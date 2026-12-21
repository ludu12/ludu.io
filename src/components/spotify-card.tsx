import { cacheLife } from 'next/cache';
import Image from 'next/image';
import { FaSpotify } from 'react-icons/fa';
import { getLatestSong } from '@/lib/spotify';
import Card from './card';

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
    <Card
      title={song.isPlaying ? 'Now Playing' : 'Recently Played'}
      icon={<FaSpotify aria-hidden />}
    >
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
            className="font-bold leading-tight text-accent transition hover:text-accent-hover hover:underline"
          >
            {song.title}
          </a>
          <p className="text-sm text-muted">{song.artist}</p>
        </div>
      </div>
    </Card>
  );
}
