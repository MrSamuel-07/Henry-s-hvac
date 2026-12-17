import {useState} from 'react';
import {CopyIcon} from './Icons';

export function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return fallbackCopy(text);
}

function fallbackCopy(text: string): Promise<void> {
  return new Promise((resolve) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // ignore fallback errors
    }
    document.body.removeChild(ta);
    resolve();
  });
}

interface CopyButtonProps {
  text: string;
  variant?: 'default' | 'footer';
  className?: string;
}

export function CopyButton({text, variant = 'default', className = ''}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    copyToClipboard(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  const baseStyles =
    variant === 'footer'
      ? 'text-[var(--cream)] border-[rgba(247,239,220,0.4)]'
      : 'text-[var(--green)] border-[var(--line)]';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-[6px] rounded-full border-[1.5px] bg-transparent min-h-[36px] px-3 py-[5px] text-[0.8rem] font-bold transition-colors hover:bg-[rgba(18,63,51,0.06)] ${baseStyles} ${className}`}
    >
      <CopyIcon />
      <span>{copied ? 'Copied ✓' : 'Copy number'}</span>
    </button>
  );
}
