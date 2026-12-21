import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vite-plus/test';
import Home from './page';

vi.mock('@/components/spotify-card', () => ({ default: () => null }));
vi.mock('@/components/advent-of-code-card', () => ({ default: () => null }));

it('shows the intro, resume and contact links', () => {
  render(<Home />);

  const href = (name: string) =>
    screen.getByRole('link', { name }).getAttribute('href');

  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
    "Hi, I'm Luke"
  );
  expect(href('here')).toBe('/resume.pdf');
  expect(href('luke@ludu.io')).toBe('mailto:luke@ludu.io');
  expect(href('GitHub')).toBe('https://github.com/ludu12');
});
