const GREEN = '#22c55e';
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';

type Item = { kind: 'text' | 'box'; label: string; highlight?: boolean; side?: boolean };

//Great just great
const items: Item[] = [
  { kind: 'text', label: 'Source program' },
  { kind: 'box', label: 'Preprocessor' },
  { kind: 'text', label: 'Modified source program' },
  { kind: 'box', label: 'Compiler' },
  { kind: 'text', label: 'Target assembly program' },
  { kind: 'box', label: 'Assembler', highlight: true },
  { kind: 'text', label: 'Relocatable machine code' },
  { kind: 'box', label: 'Linker/Loader', side: true },
  { kind: 'text', label: 'Target machine code' },
];

const CX = 200;
const BOX_W = 160;
const BOX_H = 40;
const TEXT_H = 22;
const GAP = 30;

// Work out the vertical position of every item
let cursor = 12;
const laid = items.map((item) => {
  const h = item.kind === 'box' ? BOX_H : TEXT_H;
  const top = cursor;
  cursor += h + GAP;
  return { ...item, top, bottom: top + h };
});
const HEIGHT = cursor - GAP + 12;

export default function CompilationPipeline() {
  return (
    <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
      <svg
        viewBox={`0 0 490 ${HEIGHT}`}
        role="img"
        aria-label="A language processing system: the source program goes through the preprocessor, the compiler, the assembler and the linker/loader, which also takes library files and relocatable object files, and produces target machine code"
        style={{ width: '100%', maxWidth: 490, display: 'block', margin: '0 auto' }}
      >
        <defs>
          <marker
            id="pipeline-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
          </marker>
        </defs>

        {/* arrows between items */}
        {laid.slice(0, -1).map((item, i) => (
          <line
            key={`arrow-${i}`}
            x1={CX}
            y1={item.bottom + 4}
            x2={CX}
            y2={laid[i + 1].top - 4}
            stroke="currentColor"
            strokeWidth={1.5}
            markerEnd="url(#pipeline-arrow)"
          />
        ))}

        {/* labels and boxes */}
        {laid.map((item, i) =>
          item.kind === 'text' ? (
            <text
              key={`item-${i}`}
              x={CX}
              y={item.top + 16}
              textAnchor="middle"
              fontSize={15}
              fontFamily={FONT}
              fill="currentColor"
              fillOpacity={0.9}
            >
              {item.label}
            </text>
          ) : (
            <g key={`item-${i}`}>
              <rect
                x={CX - BOX_W / 2}
                y={item.top}
                width={BOX_W}
                height={BOX_H}
                rx={8}
                fill={item.highlight ? GREEN : 'none'}
                fillOpacity={item.highlight ? 0.12 : 0}
                stroke={item.highlight ? GREEN : 'currentColor'}
                strokeOpacity={item.highlight ? 1 : 0.8}
                strokeWidth={item.highlight ? 3 : 2}
              />
              <text
                x={CX}
                y={item.top + BOX_H / 2 + 5}
                textAnchor="middle"
                fontSize={15}
                fontWeight={700}
                fontFamily={FONT}
                fill="currentColor"
              >
                {item.label}
              </text>

              {item.side && (
                <g>
                  <line
                    x1={316}
                    y1={item.top + BOX_H / 2}
                    x2={CX + BOX_W / 2 + 4}
                    y2={item.top + BOX_H / 2}
                    stroke="currentColor"
                    strokeWidth={1.5}
                    markerEnd="url(#pipeline-arrow)"
                  />
                  <text
                    x={324}
                    y={item.top + BOX_H / 2 - 2}
                    fontSize={14}
                    fontFamily={FONT}
                    fill="currentColor"
                    fillOpacity={0.9}
                  >
                    Library files
                  </text>
                  <text
                    x={324}
                    y={item.top + BOX_H / 2 + 16}
                    fontSize={14}
                    fontFamily={FONT}
                    fill="currentColor"
                    fillOpacity={0.9}
                  >
                    Relocatable object files
                  </text>
                </g>
              )}
            </g>
          ),
        )}
      </svg>
    </div>
  );
}
