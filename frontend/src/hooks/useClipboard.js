import { useCallback, useState } from 'react';

// copy(text) -> true/false. `copied` is true for 2 seconds after a successful copy.
export function useClipboard() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for older browsers or non-secure pages
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(area);
      if (!ok) return false;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    return true;
  }, []);
  return { copied, copy };
}
