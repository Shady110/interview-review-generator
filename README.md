# Interview Review Generator

Internal tool for generating structured interview feedback using AI.

## Tech Stack

- [Next.js](https://nextjs.org) — React framework
- [TypeScript](https://www.typescriptlang.org) — Type safety
- [Material UI](https://mui.com) — Component library

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment variables file and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_GEMINI_API_KEY` | Google Gemini API key for AI generation |

See `.env.example` for reference.
