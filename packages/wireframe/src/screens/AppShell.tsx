import type { ComponentType } from 'react';
import {
  LayoutGrid,
  List,
  CalendarRange,
  MessageSquare,
  Users,
  GitBranch,
  Palette,
  Settings,
  ChevronDown,
  Plus,
} from 'lucide-react';
import { AvatarStack, TopBar, WireTag, cx } from '../components/wire';
import { SetupChecklist } from '../components/SetupChecklist';

type IconType = ComponentType<{ className?: string }>;

const workViews: { label: string; icon: IconType; active?: boolean }[] = [
  { label: 'Board', icon: LayoutGrid, active: true },
  { label: 'List', icon: List },
  { label: 'Sprints', icon: CalendarRange },
  { label: 'Retros', icon: MessageSquare },
];

const settings: { label: string; icon: IconType }[] = [
  { label: 'Members', icon: Users },
  { label: 'Workflows', icon: GitBranch },
  { label: 'Cosmetics', icon: Palette },
  { label: 'Details', icon: Settings },
];

type Column = { name: string; count: number; cards: number[][] };
const columns: Column[] = [
  { name: 'To do', count: 3, cards: [[80, 55], [70]] },
  { name: 'In progress', count: 2, cards: [[85, 45]] },
  { name: 'Done', count: 5, cards: [[60]] },
];

function SkeletonCard({ lines }: { lines: number[] }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-neutral-200 bg-white p-2.5">
      {lines.map((w, i) => (
        <div key={i} className="h-2 rounded bg-neutral-200" style={{ width: `${w}%` }} />
      ))}
      <span className="h-5 w-5 rounded-full bg-neutral-300" />
    </div>
  );
}

function NavItem({ icon: Icon, label, active }: { icon: IconType; label: string; active?: boolean }) {
  return (
    <button
      type="button"
      className={cx(
        'flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px]',
        active ? 'bg-neutral-200/70 font-semibold text-neutral-900' : 'text-neutral-600 hover:bg-neutral-100',
      )}
    >
      <Icon className="h-4 w-4 text-neutral-400" />
      {label}
    </button>
  );
}

export function AppShell({
  empty = false,
  firstRun = false,
}: { empty?: boolean; firstRun?: boolean } = {}) {
  const emptyBoard = empty || firstRun;
  const cols: Column[] = emptyBoard ? columns.map((c) => ({ ...c, count: 0, cards: [] })) : columns;
  return (
    <div className="relative flex h-screen flex-col bg-white text-neutral-800 antialiased">
      <TopBar leading="home" />

      <div className="flex min-h-0 flex-1">
        {/* project-scoped sidebar */}
        <aside className="flex w-[252px] shrink-0 flex-col gap-1.5 border-r border-neutral-200 bg-neutral-50 p-3">
          {/* project switcher */}
          <button
            type="button"
            className="flex w-full items-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-2 text-left hover:bg-neutral-50"
          >
            <span className="h-[30px] w-[30px] shrink-0 rounded-md bg-neutral-400" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-neutral-900">Mobile</span>
              <span className="block text-[11px] text-neutral-500">Engineering · Acme</span>
            </span>
            <ChevronDown className="h-4 w-4 text-neutral-400" />
          </button>

          <div className="h-2" />

          {workViews.map((v) => (
            <NavItem key={v.label} icon={v.icon} label={v.label} active={v.active} />
          ))}

          <div className="mx-1 my-2 h-px bg-neutral-200" />

          <div className="px-1.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
            Project settings
          </div>
          {settings.map((s) => (
            <NavItem key={s.label} icon={s.icon} label={s.label} />
          ))}

          <div className="flex-1" />
          <p className="px-1 text-[10px] leading-snug text-neutral-400">
            Settings items appear only with the matching permission (member.add, project.update…).
          </p>
        </aside>

        {/* main: board */}
        <main className="flex min-h-0 flex-1 flex-col gap-3 px-5 py-4">
          <div className="text-xs text-neutral-500">
            Acme <span className="text-neutral-300">/</span> Engineering <span className="text-neutral-300">/</span>{' '}
            Mobile <span className="text-neutral-300">/</span> <span className="text-neutral-700">Board</span>
          </div>

          {/* board toolbar */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              className="flex h-8 items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 text-[13px] text-neutral-800 hover:bg-neutral-50"
            >
              Filter <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
            </button>
            <button
              type="button"
              className="flex h-8 items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 text-[13px] text-neutral-800 hover:bg-neutral-50"
            >
              Group by: Status <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
            </button>
            <div className="flex-1" />
            <AvatarStack names={['Amir M', 'Rhea K']} extra={2} />
          </div>

          {emptyBoard ? (
            <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 px-4 py-3 text-[13px] text-neutral-500">
              👋 This board is empty. Add your first work item with the <b className="font-semibold text-neutral-700">+</b>{' '}
              on any status column.
            </div>
          ) : null}

          {/* columns */}
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-3.5">
            {cols.map((col) => (
              <section key={col.name} className="flex flex-col gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 p-2.5">
                <header className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-neutral-700">
                    {col.name} <span className="text-neutral-400">·{col.count}</span>
                  </span>
                  <div className="flex-1" />
                  {/* per-status add */}
                  <button
                    type="button"
                    title={`Add issue to ${col.name}`}
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-neutral-300 bg-white text-[15px] leading-none text-neutral-600 hover:bg-neutral-50"
                  >
                    +
                  </button>
                </header>
                {col.cards.map((lines, i) => (
                  <SkeletonCard key={i} lines={lines} />
                ))}
                {emptyBoard ? (
                  <button
                    type="button"
                    className="flex items-center justify-center gap-1 rounded-lg border border-dashed border-neutral-300 bg-white/50 py-2 text-xs text-neutral-400 hover:border-neutral-400 hover:text-neutral-600"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add work item
                  </button>
                ) : null}
              </section>
            ))}
          </div>
        </main>
      </div>
      {firstRun ? <SetupChecklist /> : null}
      <WireTag />
    </div>
  );
}
