import {
  Search,
  Plus,
  Bell,
  LayoutGrid,
  List,
  CalendarRange,
  MessageSquare,
  Settings,
  ChevronDown,
  SignalHigh,
  SignalMedium,
  SignalLow,
  Check,
  X,
} from 'lucide-react';
import type { ComponentType, CSSProperties } from 'react';

type IconType = ComponentType<{ className?: string; style?: CSSProperties }>;
type Variant = 'board' | 'empty' | 'firstRun';

function Avatar({ initials, onRail = false }: { initials: string; onRail?: boolean }) {
  return (
    <span
      className="flex h-5 w-5 items-center justify-center rounded-full border text-[9px] font-semibold"
      style={
        onRail
          ? { background: 'var(--kn-rail-hover)', borderColor: 'var(--kn-rail-border)', color: 'var(--kn-rail-muted)' }
          : { background: 'var(--kn-surface-3)', borderColor: 'var(--kn-border)', color: 'var(--kn-text-muted)' }
      }
    >
      {initials}
    </span>
  );
}

/** Monochrome progress dot: fill steps from empty → full using the text color. */
function ProgressDot({ level }: { level: 0 | 1 | 2 | 3 }) {
  const pct = [0, 40, 70, 100][level];
  return (
    <span
      className="h-2.5 w-2.5 rounded-full border border-[var(--kn-border-strong)]"
      style={{ background: `color-mix(in srgb, var(--kn-text) ${pct}%, transparent)` }}
    />
  );
}

const priority: Record<string, IconType> = { high: SignalHigh, med: SignalMedium, low: SignalLow };

type Card = { id: string; title: string; labels: string[]; pr: keyof typeof priority; who: string; sprint?: string };
type Col = { name: string; level: 0 | 1 | 2 | 3; cards: Card[] };

const COLUMNS: Col[] = [
  {
    name: 'To do',
    level: 0,
    cards: [
      { id: 'KN-128', title: 'Design the onboarding live-preview panel', labels: ['onboarding'], pr: 'high', who: 'AM', sprint: 'S4' },
      { id: 'KN-131', title: 'Command palette (⌘K) skeleton', labels: ['platform'], pr: 'med', who: 'RK', sprint: 'S4' },
      { id: 'KN-134', title: 'Empty-state illustrations', labels: ['design'], pr: 'low', who: 'LP' },
    ],
  },
  {
    name: 'In progress',
    level: 1,
    cards: [
      { id: 'KN-120', title: 'Split-screen auth with two-tone shell', labels: ['auth'], pr: 'high', who: 'AM', sprint: 'S4' },
      { id: 'KN-125', title: 'Scope-tree membership filtering', labels: ['rbac'], pr: 'med', who: 'RK', sprint: 'S4' },
    ],
  },
  {
    name: 'In review',
    level: 2,
    cards: [{ id: 'KN-118', title: 'Board column drag + reorder', labels: ['board'], pr: 'med', who: 'MK', sprint: 'S4' }],
  },
  {
    name: 'Done',
    level: 3,
    cards: [
      { id: 'KN-110', title: 'Turborepo + Bun workspace setup', labels: ['infra'], pr: 'med', who: 'AM' },
      { id: 'KN-112', title: 'Design tokens: surface ladder', labels: ['design'], pr: 'low', who: 'LP' },
    ],
  },
];

function RailNavItem({ icon: Icon, label, active }: { icon: IconType; label: string; active?: boolean }) {
  return (
    <button
      type="button"
      className="relative flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px]"
      style={{ color: active ? 'var(--kn-rail-text)' : 'var(--kn-rail-muted)', background: active ? 'var(--kn-rail-active)' : 'transparent' }}
    >
      {active ? (
        <span className="absolute left-0 top-1.5 h-[calc(100%-12px)] w-0.5 rounded-full" style={{ background: 'var(--kn-rail-text)' }} />
      ) : null}
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function IssueCard({ c }: { c: Card }) {
  const PIcon = priority[c.pr];
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[var(--kn-border)] bg-[var(--kn-surface-2)] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.10)] hover:border-[var(--kn-border-strong)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-tight text-[var(--kn-text-subtle)]">{c.id}</span>
        <PIcon className="h-3.5 w-3.5 text-[var(--kn-text-muted)]" />
      </div>
      <div className="text-[13px] font-medium leading-snug text-[var(--kn-text)]">{c.title}</div>
      <div className="flex flex-wrap items-center gap-1.5">
        {c.labels.map((l) => (
          <span
            key={l}
            className="rounded-full border border-[var(--kn-border)] bg-[var(--kn-surface-3)] px-2 py-0.5 text-[10px] font-medium text-[var(--kn-text-muted)]"
          >
            {l}
          </span>
        ))}
      </div>
      <div className="mt-0.5 flex items-center justify-between">
        <span className="font-mono text-[10px] text-[var(--kn-text-subtle)]">{c.sprint ?? '—'}</span>
        <Avatar initials={c.who} />
      </div>
    </div>
  );
}

const CHECKLIST = [
  { label: 'Create your organization', done: true },
  { label: 'Name your first project', done: true },
  { label: 'Invite teammates', done: false },
  { label: 'Add your first work item', done: false },
];

function SetupChecklist() {
  const done = CHECKLIST.filter((c) => c.done).length;
  return (
    <div className="absolute bottom-6 right-6 w-72 rounded-2xl border border-[var(--kn-border)] bg-[var(--kn-surface-2)] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--kn-text)]">Finish setting up</span>
        <button className="text-[var(--kn-text-subtle)] hover:text-[var(--kn-text)]">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="mb-3 flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--kn-surface-3)]">
          <div className="h-full rounded-full" style={{ width: `${(done / CHECKLIST.length) * 100}%`, background: 'var(--kn-primary)' }} />
        </div>
        <span className="font-mono text-[11px] text-[var(--kn-text-subtle)]">
          {done}/{CHECKLIST.length}
        </span>
      </div>
      <ul className="flex flex-col gap-1.5">
        {CHECKLIST.map((c) => (
          <li key={c.label} className="flex items-center gap-2 text-[12px]">
            <span
              className="flex h-4 w-4 items-center justify-center rounded-full border"
              style={c.done ? { background: 'var(--kn-primary)', borderColor: 'var(--kn-primary)', color: 'var(--kn-primary-fg)' } : { borderColor: 'var(--kn-border-strong)' }}
            >
              {c.done ? <Check className="h-2.5 w-2.5" /> : null}
            </span>
            <span className={c.done ? 'text-[var(--kn-text-subtle)] line-through' : 'text-[var(--kn-text)]'}>{c.label}</span>
          </li>
        ))}
      </ul>
      <button className="mt-3 w-full rounded-lg py-1.5 text-[12px] font-semibold" style={{ background: 'var(--kn-primary)', color: 'var(--kn-primary-fg)' }}>
        Invite teammates →
      </button>
    </div>
  );
}

function AddItem() {
  return (
    <button className="flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-[var(--kn-border-strong)] py-6 text-[12px] font-medium text-[var(--kn-text-subtle)] hover:text-[var(--kn-text)]">
      <Plus className="h-3.5 w-3.5" /> Add work item
    </button>
  );
}

export function ThemedBoard({ variant = 'board' }: { variant?: Variant } = {}) {
  const showCards = variant === 'board';
  return (
    <div className="relative flex h-full flex-col">
      {/* top bar — content surface */}
      <header className="flex h-14 shrink-0 items-center gap-4 border-b border-[var(--kn-border)] bg-[var(--kn-bg)] px-4">
        <div className="flex items-center gap-2">
          <span
            className="flex h-6 w-6 items-center justify-center rounded-[7px] text-[13px] font-black"
            style={{ background: 'var(--kn-primary)', color: 'var(--kn-primary-fg)' }}
          >
            K
          </span>
          <span className="text-[13px] text-[var(--kn-text-muted)]">
            Acme <span className="text-[var(--kn-text-subtle)]">/</span> <span className="text-[var(--kn-text)]">Mobile</span>
          </span>
        </div>
        <div className="mx-auto flex h-8 w-full max-w-md items-center gap-2 rounded-lg border border-[var(--kn-border)] bg-[var(--kn-surface)] px-3 text-[13px] text-[var(--kn-text-subtle)]">
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1">Search or jump to…</span>
          <kbd className="rounded border border-[var(--kn-border)] bg-[var(--kn-surface-2)] px-1.5 font-mono text-[10px] text-[var(--kn-text-muted)]">⌘K</kbd>
        </div>
        <button
          type="button"
          className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold"
          style={{ background: 'var(--kn-primary)', color: 'var(--kn-primary-fg)' }}
        >
          <Plus className="h-4 w-4" /> New issue
        </button>
        <Bell className="h-4 w-4 text-[var(--kn-text-muted)]" />
        <Avatar initials="HP" />
      </header>

      <div className="flex min-h-0 flex-1">
        {/* left rail — charcoal / near-black in both modes */}
        <aside
          className="flex w-56 shrink-0 flex-col gap-1 p-3"
          style={{ background: 'var(--kn-rail)', borderRight: '1px solid var(--kn-rail-border)' }}
        >
          <button
            type="button"
            className="mb-2 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left"
            style={{ background: 'var(--kn-rail-hover)', border: '1px solid var(--kn-rail-border)' }}
          >
            <span className="h-7 w-7 rounded-md" style={{ background: 'var(--kn-rail-active)' }} />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold" style={{ color: 'var(--kn-rail-text)' }}>
                Mobile
              </span>
              <span className="block text-[11px]" style={{ color: 'var(--kn-rail-subtle)' }}>
                Engineering · Acme
              </span>
            </span>
            <ChevronDown className="h-4 w-4" style={{ color: 'var(--kn-rail-subtle)' }} />
          </button>
          <RailNavItem icon={LayoutGrid} label="Board" active />
          <RailNavItem icon={List} label="List" />
          <RailNavItem icon={CalendarRange} label="Sprints" />
          <RailNavItem icon={MessageSquare} label="Retros" />
          <div className="mx-1 my-2 h-px" style={{ background: 'var(--kn-rail-border)' }} />
          <div className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--kn-rail-subtle)' }}>
            Project
          </div>
          <RailNavItem icon={Settings} label="Settings" />
        </aside>

        {/* board — content surface */}
        <main className="flex min-h-0 flex-1 flex-col gap-3 bg-[var(--kn-bg)] p-4">
          <div className="flex items-center gap-2.5">
            <button className="flex h-8 items-center gap-1.5 rounded-lg border border-[var(--kn-border)] bg-[var(--kn-surface)] px-3 text-[13px] text-[var(--kn-text)]">
              Filter <ChevronDown className="h-3.5 w-3.5 text-[var(--kn-text-subtle)]" />
            </button>
            <button className="flex h-8 items-center gap-1.5 rounded-lg border border-[var(--kn-border)] bg-[var(--kn-surface)] px-3 text-[13px] text-[var(--kn-text)]">
              Group: Status <ChevronDown className="h-3.5 w-3.5 text-[var(--kn-text-subtle)]" />
            </button>
            <div className="flex-1" />
            <div className="flex -space-x-1.5">
              {['AM', 'RK', 'LP'].map((x) => (
                <Avatar key={x} initials={x} />
              ))}
            </div>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-4 gap-3">
            {COLUMNS.map((col) => (
              <section key={col.name} className="flex min-h-0 flex-col gap-2.5 rounded-2xl border border-[var(--kn-border)] bg-[var(--kn-surface)] p-2.5">
                <header className="flex items-center gap-2 px-1">
                  <ProgressDot level={col.level} />
                  <span className="text-[12px] font-semibold text-[var(--kn-text)]">{col.name}</span>
                  <span className="font-mono text-[11px] text-[var(--kn-text-subtle)]">{showCards ? col.cards.length : 0}</span>
                  <div className="flex-1" />
                  <button className="flex h-5 w-5 items-center justify-center rounded-md text-[var(--kn-text-subtle)] hover:bg-[var(--kn-surface-2)] hover:text-[var(--kn-text)]">
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </header>
                <div className="flex flex-col gap-2.5 overflow-hidden">
                  {showCards ? col.cards.map((c) => <IssueCard key={c.id} c={c} />) : <AddItem />}
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>

      {variant === 'firstRun' ? <SetupChecklist /> : null}
    </div>
  );
}
