// Original Mudrivo mark: a rounded square with a percent sign (GST) whose slash
// doubles as a currency stroke. Drawn with plain shapes, no third-party artwork.
export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Mudrivo logo">
      <rect width="64" height="64" rx="14" fill="#173D72" />
      <circle cx="21" cy="21" r="7" fill="none" stroke="#80F0C0" strokeWidth="5" />
      <circle cx="43" cy="43" r="7" fill="none" stroke="#80F0C0" strokeWidth="5" />
      <path d="M44 16 20 48" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ showTagline = false }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark />
      <span className="leading-tight">
        <span className="block text-lg font-semibold">Mudrivo</span>
        {showTagline && <span className="block text-xs opacity-80">Smart Money. Simple Decisions.</span>}
      </span>
    </span>
  );
}
