import 'server-only';

export interface SpotifySong {
  isPlaying: boolean;
  title: string;
  artist: string;
  album: string;
  albumCoverUrl?: string;
  url: string;
}

interface SpotifyTrack {
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string }[] };
  external_urls: { spotify: string };
}

const toSong = (track: SpotifyTrack, isPlaying: boolean): SpotifySong => ({
  isPlaying,
  title: track.name,
  artist: track.artists.map((a) => a.name).join(', '),
  album: track.album.name,
  albumCoverUrl: track.album.images[0]?.url,
  url: track.external_urls.spotify,
});

async function getAccessToken(): Promise<string> {
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: process.env.SPOTIFY_CLIENT_ID ?? '',
      client_secret: process.env.SPOTIFY_CLIENT_SECRET ?? '',
      refresh_token: process.env.SPOTIFY_CLIENT_REFRESH_TOKEN ?? '',
    }),
  });
  if (!res.ok) throw new Error(`Spotify token refresh failed: ${res.status}`);
  return (await res.json()).access_token;
}

async function spotifyGet(path: string, token: string): Promise<Response> {
  const res = await fetch(`https://api.spotify.com/v1${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Spotify ${path} failed: ${res.status}`);
  return res;
}

async function getCurrentlyPlaying(token: string): Promise<SpotifySong | null> {
  const res = await spotifyGet('/me/player/currently-playing', token);
  // Spotify answers 204 with no body when nothing is playing.
  if (res.status === 204) return null;

  const data = await res.json();
  // Paused tracks and podcasts fall through to the recently played song.
  if (!data.is_playing || !data.item) return null;
  if (data.currently_playing_type !== 'track') return null;
  return toSong(data.item, true);
}

async function getRecentlyPlayed(token: string): Promise<SpotifySong | null> {
  const res = await spotifyGet('/me/player/recently-played?limit=1', token);
  const data: { items: { track: SpotifyTrack }[] } = await res.json();
  const latest = data.items[0];
  return latest ? toSong(latest.track, false) : null;
}

/** The song playing now, or else the last one played. */
export async function getLatestSong(): Promise<SpotifySong | null> {
  const token = await getAccessToken();
  const current = await getCurrentlyPlaying(token).catch((error) => {
    // Still show the last song if only this endpoint is failing.
    console.error(error);
    return null;
  });
  return current ?? getRecentlyPlayed(token);
}
