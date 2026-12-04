/**
 * Stylised route chart: Shanghai at the centre of range rings, sea lanes arcing to typical destination ports.
 * Positions are schematic (west to the left), not a geographic projection.
 */
const O = { x: 392, y: 178 };
const DEST: { code: string; name: string; x: number; y: number; dx?: number; anchor?: "start" | "end" | "middle"; faint?: boolean }[] = [
  { code: "NGAPP", name: "LAGOS", x: 70, y: 272, anchor: "start", dx: 10 },
  { code: "KEMBA", name: "MOMBASA", x: 168, y: 318, anchor: "end", dx: -10 },
  { code: "AEJEA", name: "JEBEL ALI", x: 186, y: 196, anchor: "end", dx: -10 },
  { code: "PKKHI", name: "KARACHI", x: 236, y: 160, anchor: "end", dx: -10, faint: true },
  { code: "BDCGP", name: "CHITTAGONG", x: 290, y: 232, anchor: "end", dx: -10, faint: true },
  { code: "IDJKT", name: "JAKARTA", x: 342, y: 330, anchor: "middle" },
  { code: "PHMNL", name: "MANILA", x: 430, y: 258, anchor: "start", dx: 10, faint: true },
  { code: "ZADUR", name: "DURBAN", x: 150, y: 404, anchor: "start", dx: 10, faint: true },
  { code: "BRSSZ", name: "SANTOS", x: 24, y: 400, anchor: "start", dx: 10 },
  { code: "KZALA", name: "ALMATY", x: 268, y: 92, anchor: "end", dx: -10, faint: true },
];

function arc(x: number, y: number) {
  const mx = (O.x + x) / 2, my = (O.y + y) / 2;
  const dx = x - O.x, dy = y - O.y;
  const len = Math.hypot(dx, dy);
  const k = 0.22 * len;
  const cx = mx + (-dy / len) * k * (dx < 0 ? 1 : -1);
  const cy = my + (dx / len) * k * (dx < 0 ? 1 : -1);
  return `M${O.x},${O.y} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x},${y}`;
}

export default function RouteMap() {
  return (
    <div className="routemap" role="img" aria-label="Shipping lanes from Shanghai to ports in Africa, the Middle East, Asia and South America">
      <svg viewBox="0 0 480 440">
        {[70, 150, 230, 310, 390].map((r) => <circle key={r} className="ring-line" cx={O.x} cy={O.y} r={r} strokeDasharray="2 6" />)}
        <line className="ring-line" x1={O.x} y1="0" x2={O.x} y2="440" strokeDasharray="2 6" />
        <line className="ring-line" x1="0" y1={O.y} x2="480" y2={O.y} strokeDasharray="2 6" />
        {DEST.map((d) => <path key={d.code} className={`arc ${d.faint ? "faint" : ""}`} d={arc(d.x, d.y)} />)}
        {DEST.map((d) => (
          <g key={d.code} className="port">
            <circle className="ring" cx={d.x} cy={d.y} r="7" />
            <circle className="core" cx={d.x} cy={d.y} r="3" />
            <text x={d.x + (d.dx ?? 0)} y={d.anchor === "middle" ? d.y + 20 : d.y + 4} textAnchor={d.anchor ?? "start"}>{d.name}</text>
          </g>
        ))}
        <g className="origin">
          <circle className="pulse" cx={O.x} cy={O.y} r="10" />
          <circle className="core" cx={O.x} cy={O.y} r="6" />
          <text x={O.x} y={O.y - 18} textAnchor="middle">SHANGHAI</text>
        </g>
      </svg>
    </div>
  );
}
