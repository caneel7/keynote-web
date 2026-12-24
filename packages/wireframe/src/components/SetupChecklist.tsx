import { Check, Circle } from 'lucide-react';
import { cx } from './wire';

/** First-run nudge shown on the board right after onboarding. */
export function SetupChecklist() {
  const items = [
    { label: 'Create your organization', done: true },
    { label: 'Name your first project', done: true },
    { label: 'Invite teammates', done: false },
    { label: 'Add your first work item', done: false },
  ];
  const done = items.filter((i) => i.done).length;
  return (
    <div className="absolute bottom-6 right-6 z-20 w-72 rounded-xl border border-neutral-200 bg-white p-4 shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-neutral-900">Finish setting up</span>
        <span className="text-[11px] text-neutral-400">
          {done} of {items.length}
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
        <div className="h-full rounded-full bg-neutral-900" style={{ width: `${(done / items.length) * 100}%` }} />
      </div>
      <ul className="mt-3.5 flex flex-col gap-2.5">
        {items.map((i) => (
          <li key={i.label} className="flex items-center gap-2.5 text-[13px]">
            {i.done ? (
              <Check className="h-4 w-4 shrink-0 text-emerald-500" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 text-neutral-300" />
            )}
            <span className={cx(i.done ? 'text-neutral-400 line-through' : 'font-medium text-neutral-700')}>
              {i.label}
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="mt-3 w-full rounded-lg bg-neutral-900 py-2 text-[13px] font-semibold text-white hover:bg-neutral-800"
      >
        Invite teammates →
      </button>
    </div>
  );
}
