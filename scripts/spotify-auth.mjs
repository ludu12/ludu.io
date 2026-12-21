// Gets a Spotify refresh token and saves it to .env.local.
// Usage: npm run spotify:auth
import { execFile } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';

const ENV_FILE = '.env.local';
const PORT = 8888;
// Must exactly match a redirect URI in the Spotify app's settings.
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPES = 'user-read-currently-playing user-read-recently-played';

const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } = process.env;
if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET) {
  console.error(
    `Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in ${ENV_FILE} first.`
  );
  process.exit(1);
}

const state = randomBytes(16).toString('hex');
const authUrl = `https://accounts.spotify.com/authorize?${new URLSearchParams({
  response_type: 'code',
  client_id: SPOTIFY_CLIENT_ID,
  scope: SCOPES,
  redirect_uri: REDIRECT_URI,
  state,
})}`;

async function exchangeCode(code) {
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
      client_id: SPOTIFY_CLIENT_ID,
      client_secret: SPOTIFY_CLIENT_SECRET,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.refresh_token) {
    throw new Error(
      data.error_description ?? `Token exchange failed: ${res.status}`
    );
  }
  return data.refresh_token;
}

function saveToken(token) {
  const line = `SPOTIFY_CLIENT_REFRESH_TOKEN=${token}`;
  const pattern = /^SPOTIFY_CLIENT_REFRESH_TOKEN=.*$/m;
  const env = fs.readFileSync(ENV_FILE, 'utf8');
  fs.writeFileSync(
    ENV_FILE,
    pattern.test(env)
      ? env.replace(pattern, () => line)
      : `${env.trimEnd()}\n${line}\n`
  );
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== '/callback') {
    res.writeHead(404).end();
    return;
  }
  if (url.searchParams.get('state') !== state) {
    res.writeHead(400).end('State mismatch.');
    return;
  }

  try {
    const code = url.searchParams.get('code');
    if (!code) {
      throw new Error(url.searchParams.get('error') ?? 'No code returned');
    }
    saveToken(await exchangeCode(code));
    res.end('Done. You can close this tab.');
    console.log(`Saved SPOTIFY_CLIENT_REFRESH_TOKEN to ${ENV_FILE}`);
  } catch (error) {
    res.writeHead(500).end('Failed. See the terminal for details.');
    console.error(`Spotify authorization failed: ${error.message}`);
    process.exitCode = 1;
  }
  server.close();
  server.closeAllConnections();
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Open this URL to authorize:\n\n${authUrl}\n`);
  if (process.platform === 'darwin') execFile('open', [authUrl]);
});
