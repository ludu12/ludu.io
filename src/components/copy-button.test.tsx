import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import CopyButton from './copy-button';

function stubClipboard(writeText: (text: string) => Promise<void>) {
  const mock = vi.fn<typeof writeText>(writeText);
  vi.stubGlobal('navigator', { clipboard: { writeText: mock } });
  return mock;
}

describe('CopyButton', () => {
  afterEach(cleanup);

  it('copies the text and confirms it', async () => {
    const writeText = stubClipboard(async () => {});
    render(<CopyButton text="hello" label="Copy text" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy text' }));

    expect(await screen.findByRole('button', { name: 'Copied' })).toBeTruthy();
    expect(writeText).toHaveBeenCalledWith('hello');
  });

  it('does not claim success when copying is refused', async () => {
    const writeText = stubClipboard(() => Promise.reject(new Error('denied')));
    render(<CopyButton text="hello" label="Copy text" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy text' }));

    await vi.waitFor(() => expect(writeText).toHaveBeenCalled());
    expect(screen.queryByRole('button', { name: 'Copied' })).toBeNull();
  });
});
