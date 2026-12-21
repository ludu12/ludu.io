# ludu.io

Personal site for Luke Dunscombe (me).

A [Next.js](https://nextjs.org/) app (App Router, TypeScript, Tailwind CSS) deployed to [Vercel](https://vercel.com/).

## Development

Requires Node 24.

```
npm install
npm run dev
```

Other scripts:

- `npm run build` / `npm run start`: production build and server
- `npm run lint` and `npm run type-check`
- `npm run resume`: regenerate `public/resume.pdf` from `content/resume.md` (requires pandoc and xelatex)

## Spotify

`src/lib/spotify.ts` holds a Spotify client that isn't used by the site yet. To work on it, copy `.env.example` to `.env.local` and fill in the values.
