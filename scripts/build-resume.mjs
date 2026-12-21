// Builds public/resume.pdf from content/resume.md and content/resume.css.
// Requires pandoc and Google Chrome. Set CHROME_PATH if Chrome isn't in the
// default macOS location.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME =
  process.env.CHROME_PATH ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUTPUT = 'public/resume.pdf';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'resume-'));
const html = path.join(tmp, 'resume.html');
const pdf = path.join(tmp, 'resume.pdf');

try {
  execFileSync('pandoc', [
    'content/resume.md',
    '--standalone',
    '--embed-resources',
    '--css=content/resume.css',
    '--metadata=pagetitle:Luke Dunscombe - Resume',
    '--metadata=lang:en',
    `--output=${html}`,
  ]);
  execFileSync(
    CHROME,
    [
      '--headless=new',
      `--user-data-dir=${path.join(tmp, 'chrome')}`,
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdf}`,
      pathToFileURL(html).href,
    ],
    { stdio: 'ignore', timeout: 30_000 }
  );

  const pages = fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b/g);
  if (pages?.length !== 1) {
    throw new Error(`Expected 1 page, got ${pages?.length ?? 0}`);
  }
  fs.copyFileSync(pdf, OUTPUT);
  console.log(`Wrote ${OUTPUT}`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
}
