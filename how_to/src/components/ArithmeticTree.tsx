type TreeNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  operator?: boolean;
};

const ACCENT = '#a848e5';
const R = 20;

// Tree for: ((a + b) - (2 * 3)) / (a + b)
const nodes: TreeNode[] = [
  { id: 'div', label: '/', x: 290, y: 40, operator: true },

  { id: 'minus', label: '-', x: 170, y: 115, operator: true },
  { id: 'plus2', label: '+', x: 410, y: 115, operator: true },

  { id: 'plus1', label: '+', x: 90, y: 190, operator: true },
  { id: 'star', label: '*', x: 250, y: 190, operator: true },
  { id: 'a2', label: 'a', x: 370, y: 190 },
  { id: 'b2', label: 'b', x: 450, y: 190 },

  { id: 'a1', label: 'a', x: 50, y: 265 },
  { id: 'b1', label: 'b', x: 130, y: 265 },
  { id: 'two', label: '2', x: 210, y: 265 },
  { id: 'three', label: '3', x: 290, y: 265 },
];

const edges: [string, string][] = [
  ['div', 'minus'],
  ['div', 'plus2'],
  ['minus', 'plus1'],
  ['minus', 'star'],
  ['plus1', 'a1'],
  ['plus1', 'b1'],
  ['star', 'two'],
  ['star', 'three'],
  ['plus2', 'a2'],
  ['plus2', 'b2'],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

export default function ArithmeticTree() {
  return (
    <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
      <svg
        viewBox="0 0 500 305"
        role="img"
        aria-label="Tree for ((a + b) - (2 * 3)) / (a + b): a division at the root. Its left child is a subtraction of (a + b) and (2 * 3), and its right child is (a + b)."
        style={{
          width: '100%',
          maxWidth: 500,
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
