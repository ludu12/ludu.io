import { expect, it, vi } from 'vite-plus/test';
import { getDaysByYear } from './advent-of-code';

const stubTree = (response: Response) =>
  vi.stubGlobal('fetch', async () => response);

it('counts started days per year, newest first', async () => {
  stubTree(
    Response.json({
      tree: [
        { path: 'src/_2024' },
        { path: 'src/_2024/one/input.txt', size: 10 },
        { path: 'src/_2024/one/mod.rs', size: 10 },
        { path: 'src/_2025/one/input.txt', size: 10 },
        { path: 'src/_2025/two/input.txt', size: 10 },
        { path: 'src/_2025/three/input.txt', size: 0 },
        { path: 'src/utils.rs', size: 10 },
      ],
    })
  );

  expect(await getDaysByYear()).toEqual([
    { year: '2025', days: 2 },
    { year: '2024', days: 1 },
  ]);
});

it('throws when GitHub fails', async () => {
  stubTree(new Response(null, { status: 403 }));

  await expect(getDaysByYear()).rejects.toThrow('403');
});
