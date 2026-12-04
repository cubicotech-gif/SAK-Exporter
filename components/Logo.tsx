/** Container-door mark: an orange shipping container end with lock bars. */
export function Mark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="4" fill="#ff5b1f" />
      <g stroke="#0b1620" strokeWidth="2.2" strokeLinecap="round">
        <line x1="10" y1="8" x2="10" y2="32" />
        <line x1="16.5" y1="8" x2="16.5" y2="32" />
        <line x1="23.5" y1="8" x2="23.5" y2="32" />
        <line x1="30" y1="8" x2="30" y2="32" />
      </g>
      <rect x="7" y="17" width="26" height="6" rx="1" fill="#0b1620" />
      <text x="20" y="22" textAnchor="middle" fontFamily="monospace" fontWeight="700" fontSize="5.4" fill="#ff5b1f" letterSpacing=".5">SAK</text>
    </svg>
  );
}

export default function Logo({ name, light = false }: { name: string; light?: boolean }) {
  const [first, ...rest] = name.split(" ");
  return (
    <span className="logo">
      <Mark />
      <span>
        <span className="name" style={light ? { color: "#fff" } : undefined}>{first}</span>
        <span className="sub">{(rest.join(" ") || "Exporters").toUpperCase()} · CN→WORLD</span>
      </span>
    </span>
  );
}
