import type { ReactNode } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { Themed } from './theme';
import { Logo, Field, Button } from './ui';

type Mode = 'dark' | 'light';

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
    <div className="grid w-full max-w-md grid-cols-3 gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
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
    <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/[0.04] p-4">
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
    <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/[0.04] p-4">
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

function Panel({ slide = 0 }: { slide?: number }) {
  const s = SLIDES[slide % SLIDES.length];
  return (
    <div
      className="relative hidden w-1/2 shrink-0 flex-col justify-between overflow-hidden p-12 lg:flex"
      style={{ background: 'var(--kn-rail)', color: 'var(--kn-rail-text)' }}
    >
      <Logo tone="rail" />
      <div>
        <div className="mb-9">{s.mock}</div>
        <h2 className="text-[26px] font-semibold leading-tight tracking-tight">{s.title}</h2>
        <p className="mt-2.5 max-w-sm text-[14px] leading-relaxed" style={{ color: 'var(--kn-rail-muted)' }}>
          {s.body}
        </p>
        <div className="mt-6 flex gap-1.5">
          {SLIDES.map((_, i) => (
            <span
              key={i}
              className="h-1.5 rounded-full"
              style={{ width: i === slide % SLIDES.length ? 24 : 6, background: i === slide % SLIDES.length ? 'var(--kn-rail-text)' : 'var(--kn-rail-border)' }}
            />
          ))}
        </div>
      </div>
      <p className="text-[12px]" style={{ color: 'var(--kn-rail-subtle)' }}>
        Keynote — work tracking for modern teams
      </p>
    </div>
  );
}

function Shell({ mode, slide, children, footer }: { mode: Mode; slide: number; children: ReactNode; footer?: ReactNode }) {
  return (
    <Themed mode={mode}>
      <div className="flex h-full">
        <Panel slide={slide} />
        <div className="flex w-full flex-col items-center justify-center px-6 lg:w-1/2">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <div className="w-full max-w-[360px]">{children}</div>
          {footer ? <div className="mt-7 w-full max-w-[360px] text-[13px] text-[var(--kn-text-muted)]">{footer}</div> : null}
        </div>
      </div>
    </Themed>
  );
}

function Link({ children }: { children: ReactNode }) {
  return <a className="font-semibold text-[var(--kn-text)] hover:underline">{children}</a>;
}
function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 rounded-lg border px-3 py-2 text-[12px]" style={{ borderColor: 'color-mix(in srgb, #ef4444 40%, transparent)', background: 'color-mix(in srgb, #ef4444 12%, transparent)', color: '#f87171' }}>
      {children}
    </div>
  );
}

export function Login({ mode = 'light', error = false }: { mode?: Mode; error?: boolean }) {
  return (
    <Shell mode={mode} slide={0} footer={<>New to Keynote? <Link>Create an account</Link></>}>
      <h1 className="text-lg font-semibold text-[var(--kn-text)]">Log in to Keynote</h1>
      <p className="mb-5 mt-1 text-[13px] text-[var(--kn-text-muted)]">Welcome back.</p>
      {error ? <ErrorNote>Incorrect email or password.</ErrorNote> : null}
      <div className="flex flex-col gap-4">
        <Field label="Email" type="email" placeholder="you@company.com" />
        <Field label="Password" type="password" trailing={<a className="text-[12px] font-medium text-[var(--kn-text-muted)] hover:underline">Forgot password?</a>} />
        <Button variant="primary" full>Log in</Button>
      </div>
    </Shell>
  );
}

export function Register({ mode = 'light', error = false }: { mode?: Mode; error?: boolean }) {
  return (
    <Shell mode={mode} slide={1} footer={<>Already have an account? <Link>Log in</Link></>}>
      <h1 className="text-lg font-semibold text-[var(--kn-text)]">Create your account</h1>
      <p className="mb-5 mt-1 text-[13px] text-[var(--kn-text-muted)]">Start tracking work in minutes.</p>
      {error ? <ErrorNote>That email is already registered. <Link>Log in instead</Link></ErrorNote> : null}
      <div className="flex flex-col gap-4">
        <Field label="Email" type="email" placeholder="you@company.com" />
        <Field label="Password" type="password" hint="8–128 characters" />
        <Button variant="primary" full>Create account</Button>
      </div>
      <p className="mt-4 text-[11px] leading-snug text-[var(--kn-text-subtle)]">By creating an account you agree to the Terms of Service and Privacy Policy.</p>
    </Shell>
  );
}

export function ForgotPassword({ mode = 'light', sent = false }: { mode?: Mode; sent?: boolean }) {
  return (
    <Shell mode={mode} slide={2} footer={<Link>← Back to log in</Link>}>
      {sent ? (
        <div className="text-center">
          <Mail className="mx-auto mb-3 h-7 w-7 text-[var(--kn-text-muted)]" strokeWidth={1.5} />
          <h1 className="text-lg font-semibold text-[var(--kn-text)]">Check your inbox</h1>
          <p className="mt-1 text-[13px] text-[var(--kn-text-muted)]">
            If an account exists for <span className="font-medium text-[var(--kn-text)]">you@company.com</span>, a reset link is on its way.
          </p>
        </div>
      ) : (
        <>
          <h1 className="text-lg font-semibold text-[var(--kn-text)]">Reset your password</h1>
          <p className="mb-5 mt-1 text-[13px] text-[var(--kn-text-muted)]">Enter your account email and we'll send a reset link.</p>
          <div className="flex flex-col gap-4">
            <Field label="Email" type="email" placeholder="you@company.com" />
            <Button variant="primary" full>Send reset link</Button>
          </div>
        </>
      )}
    </Shell>
  );
}

export function ResetPassword({ mode = 'light' }: { mode?: Mode }) {
  return (
    <Shell mode={mode} slide={0} footer={<Link>← Back to log in</Link>}>
      <h1 className="text-lg font-semibold text-[var(--kn-text)]">Choose a new password</h1>
      <p className="mb-5 mt-1 text-[13px] text-[var(--kn-text-muted)]">For <span className="font-medium text-[var(--kn-text)]">you@company.com</span>.</p>
      <div className="flex flex-col gap-4">
        <Field label="New password" type="password" hint="8–128 characters" />
        <Field label="Confirm new password" type="password" />
        <Button variant="primary" full>Update password</Button>
      </div>
    </Shell>
  );
}

export function VerifyEmail({ mode = 'light', verified = false }: { mode?: Mode; verified?: boolean }) {
  return (
    <Shell mode={mode} slide={1} footer={<Link>← Back to log in</Link>}>
      {verified ? (
        <div className="text-center">
          <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-[var(--kn-text)]" strokeWidth={1.5} />
          <h1 className="text-lg font-semibold text-[var(--kn-text)]">Email verified</h1>
          <p className="mb-5 mt-1 text-[13px] text-[var(--kn-text-muted)]">Your account is ready to go.</p>
          <Button variant="primary" full>Continue to Keynote</Button>
        </div>
      ) : (
        <div className="text-center">
          <Mail className="mx-auto mb-3 h-8 w-8 text-[var(--kn-text-muted)]" strokeWidth={1.5} />
          <h1 className="text-lg font-semibold text-[var(--kn-text)]">Check your inbox</h1>
          <p className="mb-5 mt-1 text-[13px] text-[var(--kn-text-muted)]">
            We sent a verification link to <span className="font-medium text-[var(--kn-text)]">you@company.com</span>. Click it to activate your account.
          </p>
          <div className="flex flex-col gap-2">
            <Button variant="secondary" full>Resend email</Button>
            <Button variant="ghost" full>Change email address</Button>
          </div>
        </div>
      )}
    </Shell>
  );
}
