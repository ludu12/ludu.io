// Not wired into the site yet. Requires the SPOTIFY_* variables in .env.example.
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

async function spotifyGet(path: string): Promise<Response> {
  const res = await fetch(`https://api.spotify.com/v1${path}`, {
    headers: { Authorization: `Bearer ${await getAccessToken()}` },
  });
  if (!res.ok) throw new Error(`Spotify ${path} failed: ${res.status}`);
  return res;
}

export async function getCurrentlyPlaying(): Promise<SpotifySong | null> {
  const res = await spotifyGet('/me/player/currently-playing');
  // Spotify answers 204 with no body when nothing is playing.
  if (res.status === 204) return null;

  const data = await res.json();
  if (!data.item || data.currently_playing_type !== 'track') return null;
  return toSong(data.item, data.is_playing);
}

export async function getRecentlyPlayed(limit = 10): Promise<SpotifySong[]> {
  const res = await spotifyGet(`/me/player/recently-played?limit=${limit}`);
  const data: { items: { track: SpotifyTrack }[] } = await res.json();
  return data.items.map(({ track }) => toSong(track, false));
}
