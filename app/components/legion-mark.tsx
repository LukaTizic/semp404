/**
 * SEMPER · X with a legion-style emblem: a laurel wreath around the numeral X, drawn as a small SVG.
 * "Semper" is Latin for "always", so it stays in the corner of the home page the whole time.
 */

const C = 16;
const R = 11.6;
const rad = (d: number) => (d * Math.PI) / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;

// leaves along the left branch, from the bottom (90deg) up and round to the top (270deg)
const NODES = [112, 134, 156, 178, 200, 222, 244];
const leaves = NODES.flatMap((a, i) => {
  const tangent = a + 90; // the branch grows clockwise, bottom to top
  const outer = { x: C + (R + 1.5) * Math.cos(rad(a)), y: C + (R + 1.5) * Math.sin(rad(a)), rot: tangent - 28 };
  const inner = { x: C + (R - 1.4) * Math.cos(rad(a + 9)), y: C + (R - 1.4) * Math.sin(rad(a + 9)), rot: tangent + 30 };
  const scale = 1 - i * 0.045; // leaves get a little smaller toward the tip
  return [
    { ...outer, s: scale },
    ...(i < NODES.length - 1 ? [{ ...inner, s: scale * 0.82 }] : []),
  ];
});
const stem = (() => {
  const p = (a: number) => `${r2(C + R * Math.cos(rad(a)))} ${r2(C + R * Math.sin(rad(a)))}`;
  return `M${p(100)} A${R} ${R} 0 0 1 ${p(250)}`;
})();

function Branch({ mirror = false }: { mirror?: boolean }) {
  return (
    <g transform={mirror ? "translate(32 0) scale(-1 1)" : undefined}>
      <path d={stem} fill="none" stroke="currentColor" strokeWidth={0.7} strokeLinecap="round" opacity={0.7} />
      {leaves.map((l, i) => (
        <ellipse
          key={i}
          cx={r2(l.x)}
          cy={r2(l.y)}
          rx={r2(2.7 * l.s)}
          ry={r2(1.05 * l.s)}
          transform={`rotate(${r2(l.rot)} ${r2(l.x)} ${r2(l.y)})`}
          fill="currentColor"
        />
      ))}
    </g>
  );
}

export function LegionEmblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g className="wreath">
        <Branch />
        <Branch mirror />
        {/* the tie where the two branches cross */}
        <path d="M13.6 28.2 16 26.6l2.4 1.6M16 26.6v2.2" fill="none" stroke="currentColor" strokeWidth={0.8} strokeLinecap="round" />
      </g>
      {/* Roman X: a thick stroke and a thin one, with serifs */}
      <g className="numeral" stroke="currentColor" strokeLinecap="butt">
        <path d="M12.1 10.6 19.9 21.4" strokeWidth={2.1} />
        <path d="M19.9 10.6 12.1 21.4" strokeWidth={1} />
        <path d="M10.6 10.6h3.2M18.4 10.6h3M10.4 21.4h3.1M18.3 21.4h3.2" strokeWidth={0.8} />
      </g>
    </svg>
  );
}

export function LegionMark() {
  return (
    <a className="mark" href="#home" aria-label="semperor, back to top">
      <LegionEmblem className="mark-emblem" />
      <span className="mark-text">
        <span className="hk">SEMPER</span>
        {/* the interpunct is how Roman inscriptions separate words */}
        <span className="mark-x">
          <span className="mark-dot">·</span>X
        </span>
      </span>
    </a>
  );
}
