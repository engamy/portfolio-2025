import React, { useState } from 'react';
import './via-graphics.css';

/*
 * Live versions of the four Via diagrams that used to be flat PNGs. They share
 * one cake stand-in data set (the real parts are under NDA), so the numbers
 * agree across all four graphics the way they did in the images.
 *
 * Each graphic is a size container, so it lays itself out from the width of
 * the column it sits in. The reservation and planner graphics share a row on
 * desktop and have half the room the full-width ones do.
 */

type Kind = 'fulfilled' | 'reserved' | 'needed' | 'over' | 'onhand';
type Tone = 'ok' | 'warn' | 'bad' | 'info' | 'muted';

/** `bare` drops the outer border and padding so the graphic sits on the page. */
interface GraphicProps {
  bare?: boolean;
}

const bareClass = (bare?: boolean) => (bare ? ' via-g--bare' : '');

interface Segment {
  kind: Kind;
  value: number;
  label?: string;
}

const Bar: React.FC<{ segments: Segment[]; total: number; tall?: boolean }> = ({
  segments,
  total,
  tall
}) => (
  <div className={`via-bar${tall ? ' via-bar--tall' : ''}`} aria-hidden="true">
    {segments
      .filter(s => s.value > 0)
      .map((s, i) => (
        <span
          key={i}
          className={`via-seg via-seg--${s.kind}`}
          style={{ flexGrow: s.value / total }}
        >
          {s.label}
        </span>
      ))}
  </div>
);

const Legend: React.FC<{ items: { kind: Kind; label: string }[] }> = ({ items }) => (
  <ul className="via-legend">
    {items.map(item => (
      <li key={item.label}>
        <span className={`via-swatch via-seg--${item.kind}`} />
        {item.label}
      </li>
    ))}
  </ul>
);

const RES_LEGEND: { kind: Kind; label: string }[] = [
  { kind: 'fulfilled', label: 'Fulfilled' },
  { kind: 'reserved', label: 'Reserved' },
  { kind: 'needed', label: 'Needed' }
];

const GraphicHead: React.FC<{
  title: string;
  sub: string;
  legend?: { kind: Kind; label: string }[];
}> = ({ title, sub, legend }) => (
  <div className="via-g-head">
    <div>
      <p className="via-g-title">{title}</p>
      <p className="via-g-sub">{sub}</p>
    </div>
    {legend && <Legend items={legend} />}
  </div>
);

/* ---------- 1. Flat BOM vs. mBOM tree ---------- */

const FLAT_BOM: [string, string, string, string, number, number, number][] = [
  ['Cake flour', 'Sponge layer', '3', 'cups', 90, 0, 90],
  ['Granulated sugar', 'Sponge layer', '2', 'cups', 60, 60, 0],
  ['Parchment liner', 'Three-layer vanilla cake', '3', 'ea', 36, 60, 0],
  ['Powdered sugar', 'Vanilla buttercream', '0.75', 'lb', 27, 8, 19],
  ['Pure vanilla extract', 'Vanilla buttercream', '0.5', 'tbsp', 18, 18, 0],
  ['Sponge layer', 'Three-layer vanilla cake', '3', 'layers', 36, 6, 30],
  ['Three-layer vanilla cake', '', '', 'ea', 12, 0, 12],
  ['Unsalted butter', 'Vanilla buttercream', '0.25', 'lb', 9, 6, 3],
  ['Vanilla buttercream', 'Three-layer vanilla cake', '4', 'cups', 48, 12, 36],
  ['Whole milk', 'Sponge layer', '1', 'cups', 30, 18, 12]
];

interface TreeNode {
  id: string;
  name: string;
  qty: string;
  gross: number;
  onHand: number;
  net: number;
  children?: TreeNode[];
}

const MBOM: TreeNode = {
  id: 'cake',
  name: 'Three-layer vanilla cake',
  qty: '12 to build',
  gross: 12,
  onHand: 0,
  net: 12,
  children: [
    {
      id: 'buttercream',
      name: 'Vanilla buttercream',
      qty: '4 cups / cake',
      gross: 48,
      onHand: 12,
      net: 36,
      children: [
        { id: 'butter', name: 'Unsalted butter', qty: '0.25 lb / cup', gross: 9, onHand: 6, net: 3 },
        { id: 'powdered', name: 'Powdered sugar', qty: '0.75 lb / cup', gross: 27, onHand: 8, net: 19 },
        { id: 'vanilla', name: 'Pure vanilla extract', qty: '0.5 tbsp / cup', gross: 18, onHand: 18, net: 0 }
      ]
    },
    {
      id: 'sponge',
      name: 'Sponge layer',
      qty: '3 layers / cake',
      gross: 36,
      onHand: 6,
      net: 30,
      children: [
        { id: 'flour', name: 'Cake flour', qty: '3 cups / layer', gross: 90, onHand: 0, net: 90 },
        { id: 'sugar', name: 'Granulated sugar', qty: '2 cups / layer', gross: 60, onHand: 60, net: 0 },
        { id: 'milk', name: 'Whole milk', qty: '1 cup / layer', gross: 30, onHand: 18, net: 12 }
      ]
    },
    { id: 'liner', name: 'Parchment liner', qty: '3 ea / cake', gross: 36, onHand: 60, net: 0 }
  ]
};

export const BomVsMbom: React.FC<GraphicProps> = ({ bare }) => {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setCollapsed(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const rows: React.ReactNode[] = [];
  const walk = (node: TreeNode, depth: number) => {
    const hasKids = Boolean(node.children && node.children.length);
    const open = hasKids && !collapsed.has(node.id);
    rows.push(
      <tr key={node.id} className={hasKids ? 'via-tree-parent' : undefined}>
        <td>
          <span className="via-tree-name" style={{ paddingLeft: `${depth * 1.6}em` }}>
            {hasKids ? (
              <button
                type="button"
                className="via-tree-toggle"
                aria-expanded={open}
                onClick={() => toggle(node.id)}
              >
                <span className="via-caret" aria-hidden="true" />
                {node.name}
              </button>
            ) : (
              <span className="via-tree-leaf">{node.name}</span>
            )}
          </span>
        </td>
        <td className="via-num via-col-qty">{node.qty}</td>
        <td className="via-num">{node.gross}</td>
        <td className="via-num">{node.onHand}</td>
        <td className={`via-num${node.net > 0 ? ' via-net-short' : ''}`}>{node.net}</td>
      </tr>
    );
    if (open) node.children!.forEach(child => walk(child, depth + 1));
  };
  walk(MBOM, 0);

  return (
    <figure className={`via-g via-bom${bareClass(bare)}`} aria-label="Flat BOM vs. mBOM tree">
      <GraphicHead
        title="Flat BOM vs. mBOM tree"
        sub="The same ten parts for 12 cakes, as a spreadsheet and as a nested data grid"
      />
      <div className="via-bom-panels">
        <div className="via-bom-panel">
          <p className="via-panel-title">Spreadsheet</p>
          <p className="via-panel-sub">Hierarchy only exists as text in the Parent column</p>
          <div className="via-scroll">
            <table className="via-sheet">
              <thead>
                <tr className="via-sheet-letters">
                  <th aria-hidden="true" />
                  {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(l => (
                    <th key={l} aria-hidden="true">{l}</th>
                  ))}
                </tr>
                <tr>
                  <th className="via-sheet-rownum" aria-hidden="true">1</th>
                  <th>Part</th>
                  <th>Parent</th>
                  <th className="via-num">Qty per</th>
                  <th>Unit</th>
                  <th className="via-num">Gross</th>
                  <th className="via-num">On hand</th>
                  <th className="via-num">Net</th>
                </tr>
              </thead>
              <tbody>
                {FLAT_BOM.map((r, i) => (
                  <tr key={r[0]}>
                    <td className="via-sheet-rownum" aria-hidden="true">{i + 2}</td>
                    <td>{r[0]}</td>
                    <td>{r[1]}</td>
                    <td className="via-num">{r[2]}</td>
                    <td>{r[3]}</td>
                    <td className="via-num">{r[4]}</td>
                    <td className="via-num">{r[5]}</td>
                    <td className="via-num">{r[6]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="via-bom-panel">
          <p className="via-panel-title">mBOM tree view</p>
          <p className="via-panel-sub">
            Each part sits under the assembly it goes into, and branches collapse
          </p>
          <div className="via-scroll via-tree-card">
            <table className="via-tree">
              <thead>
                <tr>
                  <th>Part</th>
                  <th className="via-num via-col-qty">Qty per</th>
                  <th className="via-num">Gross</th>
                  <th className="via-num">On hand</th>
                  <th className="via-num">Net</th>
                </tr>
              </thead>
              <tbody>{rows}</tbody>
            </table>
          </div>
        </div>
      </div>
    </figure>
  );
};

/* ---------- 2. Reservation line lifecycle ---------- */

export const LIFECYCLE: { title: string; sub: string; segments: Segment[] }[] = [
  {
    title: 'Line created',
    sub: 'Demand recorded, nothing allocated yet',
    segments: [{ kind: 'needed', value: 10, label: 'Needed 10' }]
  },
  {
    title: 'Inventory arrives',
    sub: '7 units allocated to the line',
    segments: [
      { kind: 'reserved', value: 7, label: 'Reserved 7' },
      { kind: 'needed', value: 3, label: 'Needed 3' }
    ]
  },
  {
    title: 'Partial checkout',
    sub: '4 units pulled from inventory and used',
    segments: [
      { kind: 'fulfilled', value: 4, label: 'Fulfilled 4' },
      { kind: 'reserved', value: 3, label: 'Reserved 3' },
      { kind: 'needed', value: 3, label: 'Needed 3' }
    ]
  },
  {
    title: 'Complete',
    sub: 'All 10 units arrived, allocated, and used',
    segments: [{ kind: 'fulfilled', value: 10, label: 'Fulfilled 10' }]
  }
];

export const ReservationLifecycle: React.FC = () => (
  <figure className="via-g via-life" aria-label="Reservation line lifecycle">
    <GraphicHead
      title="Reservation line lifecycle"
      sub="One reservation line for 10 units, from recorded demand to use"
      legend={RES_LEGEND}
    />
    <ol className="via-life-steps">
      {LIFECYCLE.map((step, i) => (
        <li key={step.title} className="via-life-step">
          <span className="via-life-num" aria-hidden="true">{i + 1}</span>
          <div className="via-life-text">
            <p className="via-life-title">{step.title}</p>
            <p className="via-life-sub">{step.sub}</p>
          </div>
          <Bar segments={step.segments} total={10} tall />
        </li>
      ))}
    </ol>
  </figure>
);

/*
 * The same lifecycle as one bar that moves through its four states, for the
 * pinned scroll sequence. Every kind is always rendered (at zero when absent)
 * so the segments grow and shrink between steps instead of popping in.
 */
const STEPPER_KINDS: Kind[] = ['fulfilled', 'reserved', 'needed'];

export const LifecycleStepper: React.FC<{ step: number }> = ({ step }) => {
  const current = LIFECYCLE[Math.min(Math.max(step, 0), LIFECYCLE.length - 1)];
  const valueOf = (kind: Kind) =>
    current.segments.find(s => s.kind === kind)?.value ?? 0;

  return (
    <figure className="via-g via-stepper" aria-label="Reservation line lifecycle">
      <GraphicHead
        title="Reservation line lifecycle"
        sub="One reservation line for 10 units"
        legend={RES_LEGEND}
      />
      <div className="via-bar via-bar--tall via-stepper-bar" aria-hidden="true">
        {STEPPER_KINDS.map(kind => {
          const value = valueOf(kind);
          return (
            <span
              key={kind}
              className={`via-seg via-seg--${kind}${value ? '' : ' via-seg--empty'}`}
              style={{ flexGrow: value / 10 }}
            >
              {value ? `${kind[0].toUpperCase()}${kind.slice(1)} ${value}` : ''}
            </span>
          );
        })}
      </div>
      <ol className="via-stepper-steps">
        {LIFECYCLE.map((s, i) => (
          <li
            key={s.title}
            className={i === step ? 'is-active' : undefined}
            aria-current={i === step ? 'step' : undefined}
          >
            <span className="via-stepper-num" aria-hidden="true">{i + 1}</span>
            <span className="via-stepper-title">{s.title}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
};

/* ---------- 3. Reservation details ---------- */

interface ResLine {
  name: string;
  qty: string;
  status: string;
  statusTone: Tone;
  total: number;
  segments: Segment[];
  counts: [string, string, string];
  overReserved?: boolean;
  note: string;
  noteTone: Tone;
  cancelled?: boolean;
}

const RES_LINES: ResLine[] = [
  {
    name: 'Unsalted butter', qty: '9 lb', status: 'Oversubscribed', statusTone: 'bad', total: 9,
    segments: [{ kind: 'reserved', value: 6 }, { kind: 'over', value: 3 }],
    counts: ['0', '9 of 6 on hand', '0'], overReserved: true,
    note: '3 lb short · order by 06/08/2026', noteTone: 'warn'
  },
  {
    name: 'Powdered sugar', qty: '27 lb', status: 'Partial', statusTone: 'muted', total: 27,
    segments: [
      { kind: 'fulfilled', value: 3 }, { kind: 'reserved', value: 5 }, { kind: 'needed', value: 19 }
    ],
    counts: ['3', '5', '19'],
    note: '19 lb short · order by 06/07/2026', noteTone: 'warn'
  },
  {
    name: 'Pure vanilla extract', qty: '18 tbsp', status: 'Reserved', statusTone: 'info', total: 18,
    segments: [{ kind: 'reserved', value: 18 }],
    counts: ['0', '18', '0'],
    note: 'Lead time missing in planner', noteTone: 'info'
  },
  {
    name: 'Cake flour', qty: '90 cups', status: 'Sourcing', statusTone: 'warn', total: 90,
    segments: [{ kind: 'needed', value: 90 }],
    counts: ['0', '0', '90'],
    note: '90 cups short · order by 06/05/2026 · overdue', noteTone: 'bad'
  },
  {
    name: 'Granulated sugar', qty: '60 cups', status: 'Complete', statusTone: 'ok', total: 60,
    segments: [{ kind: 'fulfilled', value: 60 }],
    counts: ['60', '0', '0'],
    note: 'Covered', noteTone: 'ok'
  },
  {
    name: 'Whole milk', qty: '30 cups', status: 'Partial', statusTone: 'muted', total: 30,
    segments: [{ kind: 'reserved', value: 18 }, { kind: 'needed', value: 12 }],
    counts: ['0', '18', '12'],
    note: '12 cups short · order by 06/10/2026', noteTone: 'warn'
  },
  {
    name: 'Parchment liner', qty: '36 ea', status: 'Reserved', statusTone: 'info', total: 36,
    segments: [{ kind: 'fulfilled', value: 12 }, { kind: 'reserved', value: 24 }],
    counts: ['12', '24', '0'],
    note: 'Covered', noteTone: 'ok'
  },
  {
    name: 'Almond extract', qty: '6 tbsp', status: 'Cancelled', statusTone: 'muted', total: 6,
    segments: [], counts: ['', '', ''], cancelled: true,
    note: 'Cancelled 05/28/2026 by L. Park · removed from recipe', noteTone: 'muted'
  }
];

const COUNT_KINDS: Kind[] = ['fulfilled', 'reserved', 'needed'];
const COUNT_LABELS = ['Fulfilled', 'Reserved', 'Needed'];

export const ReservationDetails: React.FC<GraphicProps> = ({ bare }) => (
  <figure className={`via-g via-g--half via-res${bareClass(bare)}`} aria-label="Reservation details view">
    <GraphicHead
      title="Reservation details"
      sub="Reserving ingredients for 12 × three-layer vanilla cake · need by 06/14/2026"
      legend={RES_LEGEND}
    />
    <div className="via-res-header">
      <p className="via-res-id">
        RES-001023 <span className="via-pill via-pill--light">Pilot batch</span>
      </p>
      <p className="via-res-name">June pilot run · vanilla three-layer</p>
      <dl className="via-res-meta">
        <div><dt>Need by</dt><dd>06/14/2026</dd></div>
        <div><dt>Created by</dt><dd>Lena Park</dd></div>
        <div><dt>Last updated</dt><dd>06/05/2026</dd></div>
        <div><dt>Line items</dt><dd>8</dd></div>
      </dl>
      <p className="via-res-summary">
        1 complete, 2 reserved, 2 partial, 1 sourcing, 1 oversubscribed, 1 cancelled
      </p>
    </div>
    <div className="via-res-grid">
      {RES_LINES.map(line => (
        <div
          key={line.name}
          className={`via-card${line.cancelled ? ' via-card--cancelled' : ''}`}
        >
          <div className="via-card-top">
            <div>
              <p className="via-card-name">{line.name}</p>
              <p className="via-card-qty">{line.qty}</p>
            </div>
            <span className={`via-pill via-pill--${line.statusTone}`}>{line.status}</span>
          </div>
          {line.cancelled ? (
            <div className="via-bar" aria-hidden="true" />
          ) : (
            <Bar segments={line.segments} total={line.total} />
          )}
          {!line.cancelled && (
            <ul className="via-counts">
              {line.counts.map((c, i) => (
                <li
                  key={COUNT_KINDS[i]}
                  className={i === 1 && line.overReserved ? 'via-tone--bad' : undefined}
                >
                  <span className="via-count-label">
                    <span className={`via-dot via-seg--${COUNT_KINDS[i]}`} />
                    {COUNT_LABELS[i]}
                  </span>
                  <span className="via-count-value">{c}</span>
                </li>
              ))}
            </ul>
          )}
          <p className={`via-card-note via-tone--${line.noteTone}`}>
            {!line.cancelled && <span className="via-dot" />}
            {line.note}
          </p>
        </div>
      ))}
    </div>
  </figure>
);

/* ---------- 4. Material planner ---------- */

interface PlanItem {
  name: string;
  sub: string;
  lead: string;
  leadUnknown?: boolean;
  substitute?: boolean;
  gross: number;
  onHand: number;
  net: number;
  status: string;
  tone: Tone;
  children?: PlanItem[];
}

const PLAN: PlanItem[] = [
  {
    name: 'Vanilla buttercream', sub: 'Sub-assembly · 4 cups per cake', lead: 'Lead 2 days',
    gross: 48, onHand: 12, net: 36, status: 'Start by 06/11/2026 · upcoming', tone: 'warn',
    children: [
      {
        name: 'Unsalted butter', sub: '0.25 lb per cup of buttercream', lead: 'Lead 3 days',
        substitute: true, gross: 9, onHand: 6, net: 3,
        status: 'Order by 06/08/2026 · upcoming', tone: 'warn'
      },
      {
        name: 'Powdered sugar', sub: '0.75 lb per cup of buttercream', lead: 'Lead 4 days',
        gross: 27, onHand: 8, net: 19, status: 'Order by 06/07/2026 · upcoming', tone: 'warn'
      },
      {
        name: 'Pure vanilla extract', sub: '0.5 tbsp per cup of buttercream',
        lead: 'Lead unknown', leadUnknown: true, gross: 18, onHand: 18, net: 0,
        status: 'Lead time missing · order date can’t be calculated', tone: 'info'
      }
    ]
  },
  {
    name: 'Sponge layer', sub: 'Sub-assembly · 3 layers per cake', lead: 'Lead 1 day',
    gross: 36, onHand: 6, net: 30, status: 'Start by 06/12/2026 · upcoming', tone: 'warn',
    children: [
      {
        name: 'Cake flour', sub: '3 cups per layer', lead: 'Lead 7 days', substitute: true,
        gross: 90, onHand: 0, net: 90, status: 'Order by 06/05/2026 · overdue', tone: 'bad'
      },
      {
        name: 'Granulated sugar', sub: '2 cups per layer', lead: 'Lead 4 days',
        gross: 60, onHand: 60, net: 0, status: 'Order by 06/08/2026 · covered', tone: 'ok'
      },
      {
        name: 'Whole milk', sub: '1 cup per layer', lead: 'Lead 2 days',
        gross: 30, onHand: 18, net: 12, status: 'Order by 06/10/2026 · upcoming', tone: 'warn'
      }
    ]
  },
  {
    name: 'Parchment liner', sub: 'Component · 3 per cake', lead: 'Lead 3 days',
    gross: 36, onHand: 60, net: 0, status: 'Order by 06/10/2026 · covered', tone: 'ok'
  }
];

const PlanRow: React.FC<{ item: PlanItem }> = ({ item }) => {
  // On hand can exceed gross (the liner); the bar never shows more than gross.
  const covered = Math.min(item.onHand, item.gross);
  return (
    <li className="via-plan-item">
      <div className="via-plan-card">
        <div className="via-plan-top">
          <p className="via-card-name">
            {item.name}
            {item.substitute && <span className="via-pill via-pill--outline">1 substitute</span>}
          </p>
          <span className={`via-plan-lead${item.leadUnknown ? ' via-tone--info' : ''}`}>
            {item.lead}
          </span>
        </div>
        <p className="via-card-qty">{item.sub}</p>
        <div className="via-plan-bar-row">
          <Bar
            segments={[
              { kind: 'onhand', value: covered },
              { kind: 'needed', value: item.net }
            ]}
            total={item.gross}
          />
          <span className="via-plan-stats">
            gross {item.gross} · on hand {item.onHand} · net {item.net}
          </span>
        </div>
        <p className={`via-plan-status via-tone--${item.tone}`}>
          <span className="via-dot" />
          {item.status}
        </p>
      </div>
      {item.children && (
        <ul className="via-plan-children">
          {item.children.map(child => (
            <PlanRow key={child.name} item={child} />
          ))}
        </ul>
      )}
    </li>
  );
};

export const MaterialPlanner: React.FC<GraphicProps> = ({ bare }) => (
  <figure className={`via-g via-g--half via-plan${bareClass(bare)}`} aria-label="Material planner interface">
    <GraphicHead
      title="Material planner"
      sub="Building 12 × three-layer vanilla cake · need by 06/14/2026 · as of 06/06/2026"
      legend={[
        { kind: 'onhand', label: 'On hand' },
        { kind: 'needed', label: 'Net need' }
      ]}
    />
    <div className="via-plan-root">
      <div>
        <p className="via-plan-root-name">Three-layer vanilla cake</p>
        <p className="via-plan-root-sub">12 ea · need by 06/14/2026</p>
      </div>
      <div className="via-plan-root-lead">
        <p>Assembly lead 1 day</p>
        <p><strong>Start by 06/13/2026</strong></p>
      </div>
    </div>
    <ul className="via-plan-children via-plan-children--top">
      {PLAN.map(item => (
        <PlanRow key={item.name} item={item} />
      ))}
    </ul>
  </figure>
);
