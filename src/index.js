import { getAccessTokenFromEnv } from 'jooja-quick-auth';

async function fetchJson(url, accessToken, extraHeaders = {}) {
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...extraHeaders
    }
  });

  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = text;
  }

  return { res, json, text };
}

async function main() {
  const accessToken = await getAccessTokenFromEnv();

  // Prefer OIDC userinfo if available.
  // Fallback to /v2/me (requires r_liteprofile).
  const attempts = [
    {
      name: 'userinfo',
      url: 'https://api.linkedin.com/v2/userinfo'
    },
    {
      name: 'me',
      url: 'https://api.linkedin.com/v2/me',
      headers: { 'X-Restli-Protocol-Version': '2.0.0' }
    }
  ];

  for (const attempt of attempts) {
    const { res, json, text } = await fetchJson(attempt.url, accessToken, attempt.headers);
    if (res.ok) {
      console.log(`LinkedIn (${attempt.name}) ok:`);
      // Print a small, stable subset.
      if (attempt.name === 'userinfo') {
        console.log(`- sub:  ${json.sub ?? '(no sub)'}`);
        console.log(`- name: ${json.name ?? '(no name)'}`);
        if (json.email) console.log(`- email: ${json.email}`);
      } else {
        console.log(`- id: ${json.id ?? '(no id)'}`);
        if (json.localizedFirstName || json.localizedLastName) {
          console.log(`- name: ${(json.localizedFirstName ?? '').trim()} ${(json.localizedLastName ?? '').trim()}`.trim());
        }
      }
      return;
    }

    // Try next endpoint.
    if (res.status === 401 || res.status === 403) continue;

    throw new Error(`LinkedIn API failed: ${res.status} ${text}`);
  }

  throw new Error(
    'LinkedIn token is valid but does not permit identity endpoints. ' +
      'If you need this example to work, reconnect in JQA with OpenID (openid/profile/email) or r_liteprofile scopes.'
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
