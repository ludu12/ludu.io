import { cacheLife } from 'next/cache';
import { FaRust } from 'react-icons/fa';
import { getDaysByYear, REPO_URL } from '@/lib/advent-of-code';
import Card from './card';

async function getYears() {
  'use cache';
  try {
    const years = await getDaysByYear();
    cacheLife('hours');
    return years;
  } catch (error) {
    // Leave the card out for now, and try again soon.
    console.error(error);
    cacheLife('minutes');
    return [];
  }
}

export default async function AdventOfCodeCard() {
  const years = await getYears();
  if (years.length === 0) return null;

  return (
    <Card title="Advent of Code" icon={<FaRust aria-hidden />}>
      <ul>
        {years.map(({ year, days }) => (
          <li key={year} className="flex justify-between">
            <span>{year}</span>
            <span className="text-muted">
              {days} {days === 1 ? 'day' : 'days'}
            </span>
          </li>
        ))}
      </ul>
      <a
        href={REPO_URL}
        className="mt-2 inline-block text-sm text-accent transition hover:text-accent-hover hover:underline"
      >
        My solutions in Rust
      </a>
    </Card>
  );
}
