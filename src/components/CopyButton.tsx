import React, {useState} from 'react';
import {copyTextToClipboard} from '../data/reconData';
import {CopyIcon} from './Icons';

interface CopyButtonProps {
  text: string;
  ariaLabel?: string;
}

export function CopyButton({text, ariaLabel = `Copy phone number ${text}`}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    copyTextToClipboard(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <button
      className={`copy-btn${copied ? ' copied' : ''}`}
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Copied' : ariaLabel}
    >
      <CopyIcon />
    </button>
  );
}
