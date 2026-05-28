# Stillwater Faith

A modern minimal Christian lifestyle tool website built with Next.js 15 and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## OpenAI API

Create a `.env.local` file with:

```bash
OPENAI_API_KEY=sk-proj-your-api-key
OPENAI_MODEL=gpt-4.1-mini
```

The prayer generator calls the OpenAI Responses API from a server route, so the API key is not exposed to the browser.

## Deploy

The project is ready for Vercel. Import the repository, keep the default Next.js settings, and deploy.
