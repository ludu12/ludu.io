import { cacheLife } from 'next/cache';
import Image from 'next/image';
import { FaSpotify } from 'react-icons/fa';
import { getLatestSong } from '@/lib/spotify';

async function getSong() {
  'use cache';
  // Refresh every minute. After 5 minutes without visitors, the next one waits
  // for a fresh song instead of seeing an old one.
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });

  try {
    return await getLatestSong();
  } catch (error) {
    // The site should still build and load when Spotify doesn't respond.
    console.error(error);
    return null;
  }
}

export default async function SpotifyCard() {
  const song = await getSong();
  if (!song) return null;

  return (
    <section className="my-8 max-w-sm rounded border border-gray-200 p-4 shadow-lg">
      <div className="flex items-center justify-between pb-3">
        <h2 className="text-xl font-bold">
          {song.isPlaying ? 'Now Playing' : 'Recently Played'}
        </h2>
        <FaSpotify aria-hidden />
      </div>
      <div className="flex items-start gap-4">
        {song.albumCoverUrl && (
          <Image
            src={song.albumCoverUrl}
            alt={`${song.album} album cover`}
            width={80}
            height={80}
          />
        )}
        <div className="min-w-0">
          <a
            href={song.url}
            className="font-bold leading-tight text-primary-700 transition hover:text-primary-800 hover:underline"
          >
            {song.title}
          </a>
          <p className="text-sm text-gray-700">{song.artist}</p>
        </div>
      </div>
    </section>
  );
}
