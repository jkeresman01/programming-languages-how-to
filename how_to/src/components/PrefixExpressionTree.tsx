type TreeNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  operator?: boolean;
};

const ACCENT = '#a848e5';
const R = 20;

// Tree for the prefix expression: (+ (* v w) (/ y z))
const nodes: TreeNode[] = [
  { id: 'plus', label: '+', x: 200, y: 40, operator: true },
  { id: 'star', label: '*', x: 110, y: 120, operator: true },
  { id: 'slash', label: '/', x: 290, y: 120, operator: true },
  { id: 'v', label: 'v', x: 60, y: 200 },
  { id: 'w', label: 'w', x: 160, y: 200 },
  { id: 'y', label: 'y', x: 240, y: 200 },
  { id: 'z', label: 'z', x: 340, y: 200 },
];

const edges: [string, string][] = [
  ['plus', 'star'],
  ['plus', 'slash'],
  ['star', 'v'],
  ['star', 'w'],
  ['slash', 'y'],
  ['slash', 'z'],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

export default function PrefixExprTree() {
  return (
    <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
      <svg
        viewBox="0 0 400 240"
        role="img"
        aria-label="Tree for the prefix expression (+ (* v w) (/ y z)): plus at the root, with a multiplication of v and w on the left and a division of y and z on the right"
        style={{
          width: '100%',
          maxWidth: 400,
          display: 'block',
          margin: '0 auto',
        }}
      >
        {edges.map(([from, to]) => {
          const a = byId[from];
          const b = byId[to];
          // shorten each line so it stops at the circle edge
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy);
          const ux = dx / len;
          const uy = dy / len;
          return (
            <line
              key={`${from}-${to}`}
              x1={a.x + ux * R}
              y1={a.y + uy * R}
              x2={b.x - ux * R}
              y2={b.y - uy * R}
              stroke="currentColor"
              strokeOpacity={0.5}
              strokeWidth={1.75}
            />
          );
        })}

        {nodes.map((n) => (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r={R}
              fill={n.operator ? ACCENT : 'none'}
              fillOpacity={n.operator ? 0.1 : 0}
              stroke={n.operator ? ACCENT : 'currentColor'}
              strokeOpacity={n.operator ? 1 : 0.8}
              strokeWidth={2.5}
            />
            <text
              x={n.x}
              y={n.y + 6}
              textAnchor="middle"
              fontSize={20}
              fontWeight={700}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fill="currentColor"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
