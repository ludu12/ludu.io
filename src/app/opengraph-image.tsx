import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Luke Dunscombe, software consultant and tech lead';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const readFont = (weight: 'Regular' | 'Bold') =>
  readFile(
    join(
      process.cwd(),
      `node_modules/geist/dist/fonts/geist-mono/GeistMono-${weight}.ttf`
    )
  );

// Loaded once here so the image can be generated at build time.
const [regular, bold] = await Promise.all([
  readFont('Regular'),
  readFont('Bold'),
]);

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#0f1414',
        color: '#ededed',
        fontFamily: 'Geist Mono',
      }}
    >
      <div style={{ fontSize: 40, color: '#75b9be' }}>ludu.io</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 84, fontWeight: 700 }}>Luke Dunscombe</div>
        <div style={{ fontSize: 40, color: '#a3a3a3', marginTop: 16 }}>
          Software consultant & tech lead
        </div>
      </div>
      <div style={{ fontSize: 30, color: '#75b9be' }}>
        TypeScript · React · Rust · AWS
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Geist Mono', data: regular, weight: 400 },
        { name: 'Geist Mono', data: bold, weight: 700 },
      ],
    }
  );
}
