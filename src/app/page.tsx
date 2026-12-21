import Link from 'next/link';
import { FaGithub, FaLinkedin, FaRegEnvelope } from 'react-icons/fa';
import AdventOfCodeCard from '@/components/advent-of-code-card';
import CopyButton from '@/components/copy-button';
import SpotifyCard from '@/components/spotify-card';
import Work from '@/components/work';

const email = 'luke@ludu.io';
const linkClass = 'text-accent transition hover:text-accent-hover';

const socials = [
  { label: 'GitHub', href: 'https://github.com/ludu12', Icon: FaGithub },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/luke-dunscombe-b9712a8b',
    Icon: FaLinkedin,
  },
  { label: 'Email', href: `mailto:${email}`, Icon: FaRegEnvelope },
];

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col p-4">
      <header>
        <Link href="/" className={`text-3xl ${linkClass}`}>
          ludu.io
        </Link>
      </header>
      <main className="flex-1 py-8">
        <h1 className="my-2 text-3xl font-bold">Hi, I&apos;m Luke</h1>
        <p className="my-4">
          I&apos;m a software consultant and tech lead from Des Moines. This is
          my personal website.
        </p>
        <p className="my-4">
          You can find my resume{' '}
          {/* oxlint-disable-next-line nextjs/no-html-link-for-pages -- a file, not a page */}
          <a href="/resume.pdf" className={linkClass}>
            here
          </a>
          .
        </p>
        <p className="my-4">
          Feel free to reach out on LinkedIn, or email me at{' '}
          <a href={`mailto:${email}`} className={linkClass}>
            {email}
          </a>{' '}
          <CopyButton text={email} label="Copy email address" />
        </p>
        <Work />
        <div className="grid items-start gap-6 sm:grid-cols-2">
          <SpotifyCard />
          <AdventOfCodeCard />
        </div>
      </main>
      <footer className="flex justify-around py-4 text-lg">
        {socials.map(({ label, href, Icon }) => (
          <a key={label} href={href} aria-label={label} className={linkClass}>
            <Icon aria-hidden />
          </a>
        ))}
      </footer>
    </div>
  );
}
