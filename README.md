# ludu.io

Personal site for Luke Dunscombe (me).

A [Next.js](https://nextjs.org/) app (App Router, TypeScript, Tailwind CSS) deployed to [Vercel](https://vercel.com/).

## Development

Requires Node 26. Run `nvm use` or `fnm use` to switch to it.

```
npm install
npm run dev
```

Other scripts:

- `npm run build` / `npm run start`: production build and server
- `npm run lint` and `npm run type-check`
- `npm run resume`: regenerate `public/resume.pdf` from `content/resume.md` (requires pandoc and xelatex)

## Spotify

The homepage shows what I'm listening to, refreshed about once a minute. The card is hidden if Spotify can't be reached.

To set it up:

1. In the [Spotify dashboard](https://developer.spotify.com/dashboard), add `http://127.0.0.1:8888/callback` as a redirect URI.
2. Copy `.env.example` to `.env.local` and fill in the client ID and secret.
3. Run `npm run spotify:auth` and approve access. This saves the refresh token to `.env.local`.
4. Set the same three variables in Vercel, then redeploy.
