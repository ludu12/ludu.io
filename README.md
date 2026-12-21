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
- `npm run check`: formatting, linting and type checks (`npm run lint` and `npm run type-check` run them separately)
- `npm run format`: format all files
- `npm test`: run the tests, or `npm run test:watch` to rerun them on changes
- `npm run resume`: regenerate `public/resume.pdf` from `content/resume.md` (requires pandoc and Google Chrome)

Checks and tests use [Vite+](https://viteplus.dev/) (Vitest, Oxlint and Oxfmt), configured in `vite.config.ts`. Next.js still runs `dev` and `build`, so don't use `vp dev` or `vp build`. Pull requests run `check`, `test` and `build` in GitHub Actions.

## Deployments

Vercel deploys `main` to production. Other branches only get a preview if their name starts with `preview/`, such as `preview/new-homepage`. This is set in `vercel.json`.

Dependabot opens update PRs once a month, set in `.github/dependabot.yml`.

## Spotify

The homepage shows what I'm listening to, refreshed about once a minute. The card is hidden if Spotify can't be reached.

To set it up:

1. In the [Spotify dashboard](https://developer.spotify.com/dashboard), add `http://127.0.0.1:8888/callback` as a redirect URI.
2. Copy `.env.example` to `.env.local` and fill in the client ID and secret.
3. Run `npm run spotify:auth` and approve access. This saves the refresh token to `.env.local`.
4. Set the same three variables in Vercel, then redeploy.
