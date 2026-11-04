const P: Record<string, string> = {
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zm-3 9l2.2 2.2L15.5 10",
  tag: "M3 12V4h8l10 10-8 8L3 12zm5-5h.01",
  ship: "M3 17l2 3h14l2-3-9-3-9 3zm3-4V8h12v5M12 4v4",
  lock: "M6 11V8a6 6 0 0112 0v3M5 11h14v10H5V11z",
  arrow: "M5 12h14m-6-6l6 6-6 6",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  clock: "M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z",
  cal: "M4 7h16v13H4V7zm0-3h16v3M8 3v3m8-3v3",
  check: "M5 12.5l4.5 4.5L19 7.5",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  doc: "M7 3h7l5 5v13H7V3zm7 0v5h5M10 13h6m-6 4h6",
};
export default function Icon({ n, size = 22 }: { n: keyof typeof P | string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[n]} />
    </svg>
  );
}
