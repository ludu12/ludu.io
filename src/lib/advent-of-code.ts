import 'server-only';

const REPO = 'ludu12/adventofcode';
export const REPO_URL = `https://github.com/${REPO}`;

export interface YearSummary {
  year: string;
  days: number;
}

interface GitTree {
  tree: { path: string; size?: number }[];
}

/** Days worked on per year, newest first, counted from the solutions repo. */
export async function getDaysByYear(): Promise<YearSummary[]> {
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/git/trees/main?recursive=1`
  );
  if (!res.ok) throw new Error(`Advent of Code repo failed: ${res.status}`);
  const { tree }: GitTree = await res.json();

  const days = new Map<string, number>();
  for (const { path, size } of tree) {
    // Days that are set up but not started have an empty input file.
    const year = /^src\/_(\d{4})\/\w+\/input\.txt$/.exec(path)?.[1];
    if (year && size) days.set(year, (days.get(year) ?? 0) + 1);
  }
  return [...days]
    .map(([year, count]) => ({ year, days: count }))
    .sort((a, b) => b.year.localeCompare(a.year));
}
