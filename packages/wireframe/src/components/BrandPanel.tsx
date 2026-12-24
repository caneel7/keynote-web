import { Logo, cx } from './wire';

function MiniCard({ w = 70 }: { w?: number }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-md bg-white/10 p-2">
      <div className="h-1.5 rounded bg-white/40" style={{ width: `${w}%` }} />
      <div className="h-1.5 w-1/3 rounded bg-white/20" />
    </div>
  );
}

function BoardMock() {
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3">
      {['To do', 'Doing', 'Done'].map((c, i) => (
        <div key={c} className="flex flex-col gap-2">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-white/50">{c}</div>
          <MiniCard w={80} />
          {i < 2 ? <MiniCard w={55} /> : null}
        </div>
      ))}
    </div>
  );
}

function TreeMock() {
  return (
    <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-2 py-1">
        <span className="h-3.5 w-3.5 rounded bg-white/50" />
        <span className="text-[13px] font-semibold text-white/80">Acme</span>
      </div>
      <div className="ml-4 border-l border-white/10 pl-3">
        <div className="py-1 text-[10px] font-bold uppercase tracking-wide text-white/40">Engineering</div>
        <div className="flex items-center gap-2 py-1 pl-2 text-[12px] text-white/70">
          <span className="h-2.5 w-2.5 rounded bg-white/40" /> Mobile
        </div>
        <div className="flex items-center gap-2 py-1 pl-2 text-[12px] text-white/70">
          <span className="h-2.5 w-2.5 rounded bg-white/40" /> Website
        </div>
      </div>
    </div>
  );
}

function SprintMock() {
  return (
    <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3 flex h-20 items-end gap-1.5">
        {[62, 54, 46, 40, 30, 22, 12].map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-white/25" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="h-1.5 w-1/2 rounded bg-white/30" />
    </div>
  );
}

const SLIDES = [
  { mock: <BoardMock />, title: 'Plan the work. Track the work.', body: 'Boards, lists and sprints for every project — all in one place.' },
  { mock: <TreeMock />, title: 'Every team, cleanly scoped.', body: 'Organizations, workspaces and projects, with the right people in each.' },
  { mock: <SprintMock />, title: 'Ship on a rhythm.', body: 'Sprints, retros and workflows that keep work moving forward.' },
];

export function BrandPanel({ slide = 0 }: { slide?: number }) {
  const s = SLIDES[slide % SLIDES.length];
  return (
    <div className="relative hidden w-1/2 shrink-0 flex-col justify-between overflow-hidden bg-neutral-900 p-12 text-white lg:flex">
      <Logo tone="light" />
      <div>
        <div className="mb-9">{s.mock}</div>
        <h2 className="text-[26px] font-semibold leading-tight tracking-tight">{s.title}</h2>
        <p className="mt-2.5 max-w-sm text-[14px] leading-relaxed text-neutral-400">{s.body}</p>
        <div className="mt-6 flex gap-1.5">
          {SLIDES.map((_, i) => (
            <span
              key={i}
              className={cx('h-1.5 rounded-full transition-all', i === slide % SLIDES.length ? 'w-6 bg-white' : 'w-1.5 bg-white/30')}
            />
          ))}
        </div>
      </div>
      <p className="text-[12px] text-neutral-500">Keynote — work tracking for modern teams</p>
    </div>
  );
}
