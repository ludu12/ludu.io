import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { getLatestSong } from './spotify';

const track = (name: string) => ({
  name,
  artists: [{ name: 'Artist A' }, { name: 'Artist B' }],
  album: { name: 'Album', images: [{ url: 'https://i.scdn.co/image/cover' }] },
  external_urls: { spotify: 'https://open.spotify.com/track/1' },
});

const playing = (overrides = {}) =>
  Response.json({
    is_playing: true,
    currently_playing_type: 'track',
    item: track('Current'),
    ...overrides,
  });

const failure = (status: number) => new Response(null, { status });

function stubSpotify({
  token = () => Response.json({ access_token: 'token' }),
  current = () => new Response(null, { status: 204 }),
  recent = () => Response.json({ items: [{ track: track('Recent') }] }),
}: Partial<Record<'token' | 'current' | 'recent', () => Response>> = {}) {
  const fetchMock = vi.fn<
    (url: string, init?: RequestInit) => Promise<Response>
  >(async (url) => {
    if (url === 'https://accounts.spotify.com/api/token') return token();
    if (url.endsWith('/me/player/currently-playing')) return current();
    if (url.includes('/me/player/recently-played')) return recent();
    throw new Error(`Unexpected request: ${url}`);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('getLatestSong', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('returns the song that is playing', async () => {
    const fetchMock = stubSpotify({ current: playing });

    expect(await getLatestSong()).toEqual({
      isPlaying: true,
      title: 'Current',
      artist: 'Artist A, Artist B',
      album: 'Album',
      albumCoverUrl: 'https://i.scdn.co/image/cover',
      url: 'https://open.spotify.com/track/1',
    });
    expect(fetchMock).toHaveBeenLastCalledWith(
      'https://api.spotify.com/v1/me/player/currently-playing',
      { headers: { Authorization: 'Bearer token' } }
    );
  });

  it.each([
    ['nothing is playing', () => failure(204)],
    ['the song is paused', () => playing({ is_playing: false })],
    [
      'a podcast is playing',
      () => playing({ currently_playing_type: 'episode' }),
    ],
    ['there is no track', () => playing({ item: null })],
    ['currently playing fails', () => failure(503)],
  ])('returns the last played song when %s', async (_, current) => {
    stubSpotify({ current });

    expect(await getLatestSong()).toMatchObject({
      isPlaying: false,
      title: 'Recent',
    });
  });

  it('returns null when there is no listening history', async () => {
    stubSpotify({ recent: () => Response.json({ items: [] }) });

    expect(await getLatestSong()).toBeNull();
  });

  it('throws when the refresh token is rejected', async () => {
    stubSpotify({ token: () => failure(400) });

    await expect(getLatestSong()).rejects.toThrow('token refresh failed: 400');
  });

  it('throws when both player endpoints fail', async () => {
    stubSpotify({ current: () => failure(503), recent: () => failure(503) });

    await expect(getLatestSong()).rejects.toThrow('failed: 503');
  });
});
