# linkedin-jqa

A very simple example project that uses:
- https://github.com/jooja-mind/jooja-auth-hub-client

What it does:
- gets a LinkedIn access token from JQA
- calls a minimal identity endpoint (`/v2/userinfo` or `/v2/me`)
- prints a small identity summary

## Install

```bash
cd ~/node/jqa_examples/linkedin-jqa
npm install
cp .env.example .env
```

Fill in `.env` with:
- `JQA_UUID`
- `JQA_SECRET`
- `JQA_PROVIDER=linkedin`
- `JQA_BASE_URL=https://jooja-auth.leverton.dev`

## Run

```bash
npm run me
```

## What is inside

This project is intentionally tiny:
- one file: `src/index.js`
- token retrieval via `getAccessTokenFromEnv()`
- a plain `fetch` call to the LinkedIn API

## Related JQA examples

- Google Drive: https://github.com/jooja-mind/google-drive
- Apple Music: https://github.com/jooja-mind/apple-music-jqa
- Notion: https://github.com/jooja-mind/notion-jqa
