import type { DiagramSlug } from '../types/portfolio';

interface ProjectDiagramProps {
  slug: DiagramSlug;
  compact?: boolean;
}

interface NodeDef {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub: string;
  accent?: boolean;
}

interface EdgeDef {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const DIAGRAMS: Record<DiagramSlug, { nodes: NodeDef[]; edges: EdgeDef[] }> = {
  'enterprise-telephony-crm': {
    nodes: [
      { x: 16, y: 36, w: 120, h: 52, label: 'MS Teams SDK', sub: 'Voice / Calls' },
      { x: 176, y: 36, w: 124, h: 52, label: 'Apache Kafka', sub: 'Event Bus', accent: true },
      { x: 340, y: 36, w: 124, h: 52, label: 'Service Cloud', sub: 'Apex & LWC', accent: true },
      { x: 176, y: 112, w: 124, h: 40, label: 'GitHub Actions', sub: 'CI/CD Pipeline' },
    ],
    edges: [
      { x1: 136, y1: 62, x2: 176, y2: 62 },
      { x1: 300, y1: 62, x2: 340, y2: 62 },
      { x1: 238, y1: 112, x2: 402, y2: 88 },
    ],
  },
  'agentic-design-framework': {
    nodes: [
      { x: 16, y: 50, w: 136, h: 58, label: 'Central Repo', sub: 'Rules & Skills', accent: true },
      { x: 192, y: 20, w: 120, h: 46, label: 'Git CLI / MCP', sub: 'Zero-Footprint' },
      { x: 192, y: 92, w: 120, h: 46, label: 'Security Checks', sub: 'No Secrets' },
      { x: 350, y: 50, w: 114, h: 58, label: '10+ Projects', sub: 'Work Logs', accent: true },
    ],
    edges: [
      { x1: 152, y1: 68, x2: 192, y2: 43 },
      { x1: 152, y1: 90, x2: 192, y2: 115 },
      { x1: 312, y1: 43, x2: 350, y2: 68 },
      { x1: 312, y1: 115, x2: 350, y2: 90 },
    ],
  },
  'dph-pipeline': {
    nodes: [
      { x: 14, y: 46, w: 94, h: 56, label: 'PDF Invoices', sub: 'Drive / Inbox' },
      { x: 132, y: 46, w: 98, h: 56, label: 'Gemini API', sub: 'JSON Extract', accent: true },
      { x: 254, y: 46, w: 100, h: 56, label: 'Validator', sub: 'VAT & Dups', accent: true },
      { x: 378, y: 46, w: 88, h: 56, label: 'DPH / KH', sub: 'XML / Sheet' },
    ],
    edges: [
      { x1: 108, y1: 74, x2: 132, y2: 74 },
      { x1: 230, y1: 74, x2: 254, y2: 74 },
      { x1: 354, y1: 74, x2: 378, y2: 74 },
    ],
  },
  angrygains: {
    nodes: [
      { x: 16, y: 46, w: 118, h: 56, label: 'Shoptet D2C', sub: 'angrygains.cz', accent: true },
      { x: 174, y: 20, w: 124, h: 46, label: 'Order Flows', sub: 'Auto Dispatch' },
      { x: 174, y: 92, w: 124, h: 46, label: 'Invoicing', sub: 'VAT & ERP' },
      { x: 338, y: 46, w: 126, h: 56, label: 'Fulfillment', sub: 'Stock & P&L', accent: true },
    ],
    edges: [
      { x1: 134, y1: 64, x2: 174, y2: 43 },
      { x1: 134, y1: 84, x2: 174, y2: 115 },
      { x1: 298, y1: 43, x2: 338, y2: 64 },
      { x1: 298, y1: 115, x2: 338, y2: 84 },
    ],
  },
  'desktop-ai-apps': {
    nodes: [
      { x: 16, y: 46, w: 124, h: 58, label: 'Tauri v2 / WPF', sub: 'Rust / OS Lock', accent: true },
      { x: 184, y: 20, w: 128, h: 46, label: 'Gemini Live API', sub: 'Realtime Stream' },
      { x: 184, y: 92, w: 128, h: 46, label: 'CF Workers', sub: 'REST Edge API', accent: true },
      { x: 352, y: 92, w: 112, h: 46, label: 'D1 SQLite', sub: 'Tasks & State' },
    ],
    edges: [
      { x1: 140, y1: 65, x2: 184, y2: 43 },
      { x1: 140, y1: 85, x2: 184, y2: 115 },
      { x1: 312, y1: 115, x2: 352, y2: 115 },
    ],
  },
  'zdrave-packy': {
    nodes: [
      { x: 16, y: 46, w: 120, h: 56, label: 'React + TS', sub: 'Semantic HTML' },
      { x: 176, y: 46, w: 124, h: 56, label: 'CF Workers', sub: 'Edge + SSL', accent: true },
      { x: 340, y: 20, w: 124, h: 46, label: 'zdravepacky.cz', sub: 'Mobile First', accent: true },
      { x: 340, y: 92, w: 124, h: 46, label: 'Search Console', sub: 'Local SEO' },
    ],
    edges: [
      { x1: 136, y1: 74, x2: 176, y2: 74 },
      { x1: 300, y1: 64, x2: 340, y2: 43 },
      { x1: 300, y1: 84, x2: 340, y2: 115 },
    ],
  },
};

export function ProjectDiagram({ slug, compact = false }: ProjectDiagramProps) {
  const diagram = DIAGRAMS[slug];

  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/10 bg-[#0B0D12] ${
        compact ? 'p-2.5' : 'p-5'
      }`}
    >
      <svg
        viewBox="0 0 480 162"
        className={`w-full ${compact ? 'h-28 sm:h-32' : 'h-48 sm:h-56'}`}
        role="img"
        aria-label={`Architecture diagram: ${slug}`}
      >
        <defs>
          <pattern id={`grid-${slug}-${compact ? 'c' : 'f'}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="480" height="162" fill={`url(#grid-${slug}-${compact ? 'c' : 'f'})`} />

        {/* Edges */}
        {diagram.edges.map((e, idx) => (
          <line
            key={idx}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            stroke="rgba(96, 165, 250, 0.55)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
        ))}

        {/* Nodes */}
        {diagram.nodes.map((node) => (
          <g key={node.label}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx="8"
              fill={node.accent ? '#172033' : '#12151C'}
              stroke={node.accent ? '#60A5FA' : 'rgba(255,255,255,0.18)'}
              strokeWidth={node.accent ? '1.25' : '1'}
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + node.h / 2 - 4}
              textAnchor="middle"
              fill="#F5F5F3"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="11.5"
              fontWeight="600"
            >
              {node.label}
            </text>
            <text
              x={node.x + node.w / 2}
              y={node.y + node.h / 2 + 12}
              textAnchor="middle"
              fill={node.accent ? '#93C5FD' : '#9CA3AF'}
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="9.5"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
