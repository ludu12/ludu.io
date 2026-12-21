import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { getLatestSong, type SpotifySong } from '@/lib/spotify';
import SpotifyCard from './spotify-card';

vi.mock('@/lib/spotify');
// Caching only works inside Next.js.
vi.mock('next/cache', () => ({ cacheLife: () => {} }));

const song: SpotifySong = {
  isPlaying: true,
  title: 'Song',
  artist: 'Artist',
  album: 'Album',
  albumCoverUrl: 'https://i.scdn.co/image/cover',
  url: 'https://open.spotify.com/track/1',
};

// Testing Library can't render async Server Components, so await it first.
const renderCard = async () => render(await SpotifyCard());

describe('SpotifyCard', () => {
  afterEach(cleanup);

  it('shows the song that is playing', async () => {
    vi.mocked(getLatestSong).mockResolvedValue(song);
    await renderCard();

    expect(screen.getByRole('heading').textContent).toBe('Now Playing');
    expect(
      screen.getByRole('link', { name: 'Song' }).getAttribute('href')
    ).toBe(song.url);
    expect(screen.getByText('Artist')).toBeTruthy();
    expect(screen.getByAltText('Album album cover')).toBeTruthy();
  });

  it('labels a song that is not playing as recently played', async () => {
    vi.mocked(getLatestSong).mockResolvedValue({ ...song, isPlaying: false });
    await renderCard();

    expect(screen.getByRole('heading').textContent).toBe('Recently Played');
  });

  it('leaves out the cover when there is none', async () => {
    vi.mocked(getLatestSong).mockResolvedValue({
      ...song,
      albumCoverUrl: undefined,
    });
    await renderCard();

    expect(screen.queryByRole('img')).toBeNull();
  });

  it('renders nothing when there is no song', async () => {
    vi.mocked(getLatestSong).mockResolvedValue(null);
    const { container } = await renderCard();

    expect(container.innerHTML).toBe('');
  });

  it('renders nothing when Spotify fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.mocked(getLatestSong).mockRejectedValue(new Error('Spotify is down'));
    const { container } = await renderCard();

    expect(container.innerHTML).toBe('');
  });
});
