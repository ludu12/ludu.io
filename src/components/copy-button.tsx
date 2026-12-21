'use client';

import { useEffect, useState } from 'react';
import { FaCheck, FaRegCopy } from 'react-icons/fa';

interface CopyButtonProps {
  text: string;
  label: string;
}

export default function CopyButton({ text, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard access was refused. The text is on the page to copy by hand.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Copied' : label}
      title={copied ? 'Copied' : label}
      className="cursor-pointer p-1 align-middle text-primary-700 transition hover:text-primary-800"
    >
      {copied ? <FaCheck aria-hidden /> : <FaRegCopy aria-hidden />}
    </button>
  );
}
