import { Check, Plus } from 'lucide-react';
import { Themed } from './theme';
import { Logo, Field, Button, cx } from './ui';

type Mode = 'dark' | 'light';
type Step = 1 | 2 | 3;

const STEPS = [
  { n: 1, label: 'Organization' },
  { n: 2, label: 'Project' },
  { n: 3, label: 'Invite' },
] as const;

/** The live preview that assembles on the charcoal rail as the user advances. */
function Preview({ step }: { step: Step }) {
  return (
    <div
      className="relative hidden w-1/2 shrink-0 flex-col justify-between overflow-hidden p-12 lg:flex"
      style={{ background: 'var(--kn-rail)', color: 'var(--kn-rail-text)' }}
    >
      <Logo tone="rail" />

      <div className="flex flex-col items-start">
        <span className="mb-4 text-[12px] font-medium" style={{ color: 'var(--kn-rail-subtle)' }}>
          Live preview
        </span>

        {/* a white app card that fills in as steps complete */}
        <div className="w-full max-w-sm overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
          {/* org header */}
          <div className="flex items-center gap-2.5 border-b border-white/10 p-3">
            <span className={cx('h-8 w-8 rounded-md', step >= 1 ? 'bg-white/80' : 'bg-white/15')} />
            <span>
              <span className={cx('block h-2.5 w-28 rounded', step >= 1 ? 'bg-white/70' : 'bg-white/15')} />
              <span className="mt-1 block h-2 w-16 rounded bg-white/15" />
            </span>
          </div>
          {/* workspace + project */}
          <div className="space-y-2 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wide text-white/40">General</div>
            <div className={cx('flex items-center gap-2 rounded-md p-2 transition', step >= 2 ? 'bg-white/[0.07]' : '')}>
              <span className={cx('h-5 w-5 rounded', step >= 2 ? 'bg-white/60' : 'bg-white/15')} />
              <span className={cx('h-2.5 flex-1 rounded', step >= 2 ? 'bg-white/50' : 'bg-white/10')} style={{ maxWidth: step >= 2 ? '60%' : '40%' }} />
            </div>
            {/* team row */}
            <div className={cx('flex items-center gap-1.5 pt-1 transition', step >= 3 ? 'opacity-100' : 'opacity-30')}>
              {['AM', 'RK', 'LP'].map((a, i) => (
                <span
                  key={a}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-[9px] font-semibold text-white/70"
                  style={{ background: step >= 3 ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)' }}
                >
                  {step >= 3 ? a : ''}
                </span>
              ))}
              {step >= 3 ? <span className="flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-white/20 text-white/40"><Plus className="h-3 w-3" /></span> : null}
            </div>
          </div>
        </div>
      </div>

      <p className="text-[12px]" style={{ color: 'var(--kn-rail-subtle)' }}>
        This is your workspace taking shape.
      </p>
    </div>
  );
}

function Stepper({ step }: { step: Step }) {
  return (
    <div className="mb-8 flex items-center gap-2">
      {STEPS.map((s, i) => {
        const done = step > s.n;
        const active = step === s.n;
        return (
          <div key={s.n} className="flex items-center gap-2">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold"
              style={
                done
                  ? { background: 'var(--kn-primary)', color: 'var(--kn-primary-fg)' }
                  : active
                    ? { border: '1.5px solid var(--kn-text)', color: 'var(--kn-text)' }
                    : { border: '1.5px solid var(--kn-border-strong)', color: 'var(--kn-text-subtle)' }
              }
            >
              {done ? <Check className="h-3.5 w-3.5" /> : s.n}
            </span>
            <span className={cx('text-[12px]', active ? 'font-semibold text-[var(--kn-text)]' : 'text-[var(--kn-text-subtle)]')}>{s.label}</span>
            {i < STEPS.length - 1 ? <span className="mx-1 h-px w-6 bg-[var(--kn-border-strong)]" /> : null}
          </div>
        );
      })}
    </div>
  );
}

function Shell({ mode, step, children }: { mode: Mode; step: Step; children: React.ReactNode }) {
  return (
    <Themed mode={mode}>
      <div className="flex h-full">
        <Preview step={step} />
        <div className="flex w-full flex-col justify-center px-6 lg:w-1/2 lg:px-16">
          <div className="mx-auto w-full max-w-[380px]">
            <Stepper step={step} />
            {children}
          </div>
        </div>
      </div>
    </Themed>
  );
}

export function Step1Organization({ mode = 'light' }: { mode?: Mode }) {
  return (
    <Shell mode={mode} step={1}>
      <h1 className="text-xl font-semibold text-[var(--kn-text)]">Create your organization</h1>
      <p className="mb-6 mt-1.5 text-[13px] text-[var(--kn-text-muted)]">This is the home for your company's workspaces and projects.</p>
      <div className="flex flex-col gap-4">
        <Field label="Organization name" placeholder="Acme Inc." />
        <Field label="URL" placeholder="acme" hint="keynote.app/acme" />
        <div className="mt-2 flex justify-end">
          <Button variant="primary">Continue →</Button>
        </div>
      </div>
    </Shell>
  );
}

export function Step2Project({ mode = 'light' }: { mode?: Mode }) {
  return (
    <Shell mode={mode} step={2}>
      <h1 className="text-xl font-semibold text-[var(--kn-text)]">Name your first project</h1>
      <p className="mb-6 mt-1.5 text-[13px] text-[var(--kn-text-muted)]">Projects hold your boards, sprints and work items. You can add more later.</p>
      <div className="flex flex-col gap-4">
        <Field label="Project name" placeholder="Mobile app" />
        <Field label="Key" placeholder="KN" hint="Used for issue IDs, e.g. KN-128" />
        <div className="mt-2 flex items-center justify-between">
          <Button variant="ghost">← Back</Button>
          <Button variant="primary">Continue →</Button>
        </div>
      </div>
    </Shell>
  );
}

export function Step3Invite({ mode = 'light' }: { mode?: Mode }) {
  return (
    <Shell mode={mode} step={3}>
      <h1 className="text-xl font-semibold text-[var(--kn-text)]">Invite your team</h1>
      <p className="mb-6 mt-1.5 text-[13px] text-[var(--kn-text-muted)]">Add teammates now, or skip and invite them later from settings.</p>
      <div className="flex flex-col gap-3">
        {['', ''].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex h-10 flex-1 items-center rounded-lg border border-[var(--kn-border)] bg-[var(--kn-surface-2)] px-3 text-[13px] text-[var(--kn-text-subtle)]">
              name@company.com
            </div>
            <div className="flex h-10 items-center gap-1.5 rounded-lg border border-[var(--kn-border)] bg-[var(--kn-surface)] px-3 text-[13px] text-[var(--kn-text-muted)]">
              Member ▾
            </div>
          </div>
        ))}
        <button className="flex items-center gap-1.5 self-start text-[13px] font-medium text-[var(--kn-text-muted)] hover:text-[var(--kn-text)]">
          <Plus className="h-3.5 w-3.5" /> Add another
        </button>
        <div className="mt-4 flex items-center justify-between">
          <Button variant="ghost">Skip for now</Button>
          <Button variant="primary">Finish &amp; go to board</Button>
        </div>
      </div>
    </Shell>
  );
}
