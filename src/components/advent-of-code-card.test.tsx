import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vite-plus/test';
import { getDaysByYear } from '@/lib/advent-of-code';
import AdventOfCodeCard from './advent-of-code-card';

vi.mock('@/lib/advent-of-code');
vi.mock('next/cache', () => ({ cacheLife: () => {} }));

const renderCard = async () => render(await AdventOfCodeCard());

afterEach(cleanup);

it('lists the days for each year', async () => {
  vi.mocked(getDaysByYear).mockResolvedValue([
    { year: '2025', days: 12 },
    { year: '2024', days: 1 },
  ]);
  await renderCard();

  expect(
    screen.getAllByRole('listitem').map((item) => item.textContent)
  ).toEqual(['202512 days', '20241 day']);
});

it('renders nothing when GitHub fails', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.mocked(getDaysByYear).mockRejectedValue(new Error('rate limited'));
  const { container } = await renderCard();

  expect(container.innerHTML).toBe('');
});
