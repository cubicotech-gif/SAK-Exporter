/** Mark: a rounded tile with an upward route arrow — global sourcing, two divisions. */
export function Mark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="lg-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6a1a" /><stop offset="1" stopColor="#ff9a3c" /></linearGradient>
        <linearGradient id="lg-b" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#3a6bff" /><stop offset="1" stopColor="#22c3ee" /></linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="#0c1424" />
      <path d="M9 27c5-0 8-3 11-8s6-8 11-8" fill="none" stroke="url(#lg-a)" strokeWidth="4" strokeLinecap="round" />
      <path d="M9 17c4 0 6 2 8 4" fill="none" stroke="url(#lg-b)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="31" cy="11" r="3.2" fill="#fff" />
    </svg>
  );
}

export default function Logo({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <span className="logo">
      <Mark />
      <span>
        <span className="name" style={light ? { color: "#fff" } : undefined}>{name}</span>
        <span className="sub" style={light ? { color: "#8592a6" } : undefined}>Machinery · Cars · Parts — worldwide</span>
      </span>
    </span>
  );
}
