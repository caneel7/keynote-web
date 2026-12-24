import type { ReactNode } from 'react';

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ');

export function Logo({ tone = 'content' }: { tone?: 'content' | 'rail' }) {
  const square = tone === 'rail' ? { background: 'var(--kn-rail-text)', color: 'var(--kn-rail)' } : { background: 'var(--kn-primary)', color: 'var(--kn-primary-fg)' };
  const word = tone === 'rail' ? 'var(--kn-rail-text)' : 'var(--kn-text)';
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[7px] text-[14px] font-black" style={square}>
        K
      </span>
      <span className="text-[17px] font-bold tracking-tight" style={{ color: word }}>
        Keynote
      </span>
    </div>
  );
}

export function Button({
  children,
  variant = 'primary',
  full = false,
}: {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  full?: boolean;
}) {
  const base = 'inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-[13px] font-semibold';
  if (variant === 'primary')
    return (
      <button type="button" className={cx(base, full && 'w-full')} style={{ background: 'var(--kn-primary)', color: 'var(--kn-primary-fg)' }}>
        {children}
      </button>
    );
  if (variant === 'secondary')
    return (
      <button
        type="button"
        className={cx(base, 'border border-[var(--kn-border)] bg-[var(--kn-surface)] text-[var(--kn-text)] hover:border-[var(--kn-border-strong)]', full && 'w-full')}
      >
        {children}
      </button>
    );
  return (
    <button type="button" className={cx(base, 'text-[var(--kn-text-muted)] hover:text-[var(--kn-text)]', full && 'w-full')}>
      {children}
    </button>
  );
}

export function Field({
  label,
  placeholder,
  type = 'text',
  hint,
  trailing,
}: {
  label: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password';
  hint?: string;
  trailing?: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center justify-between">
        <span className="text-[13px] font-medium text-[var(--kn-text)]">{label}</span>
        {trailing}
      </span>
      <span className="flex h-10 items-center rounded-lg border border-[var(--kn-border)] bg-[var(--kn-surface-2)] px-3 text-[13px] text-[var(--kn-text-subtle)]">
        {type === 'password' ? '••••••••' : placeholder}
      </span>
      {hint ? <span className="mt-1 block text-[11px] text-[var(--kn-text-subtle)]">{hint}</span> : null}
    </label>
  );
}

export function Avatar({ initials, onRail = false, size = 20 }: { initials: string; onRail?: boolean; size?: number }) {
  return (
    <span
      className="flex items-center justify-center rounded-full border font-semibold"
      style={{
        height: size,
        width: size,
        fontSize: size * 0.42,
        ...(onRail
          ? { background: 'var(--kn-rail-hover)', borderColor: 'var(--kn-rail-border)', color: 'var(--kn-rail-muted)' }
          : { background: 'var(--kn-surface-3)', borderColor: 'var(--kn-border)', color: 'var(--kn-text-muted)' }),
      }}
    >
      {initials}
    </span>
  );
}

export function AvatarStack({ names, extra }: { names: string[]; extra?: number }) {
  return (
    <div className="flex items-center -space-x-1.5">
      {names.map((n) => (
        <Avatar key={n} initials={n.split(' ').map((p) => p[0]).join('').slice(0, 2)} />
      ))}
      {extra ? (
        <span className="flex h-5 items-center justify-center rounded-full border border-[var(--kn-border)] bg-[var(--kn-surface-3)] px-1.5 text-[9px] font-semibold text-[var(--kn-text-muted)]">
          +{extra}
        </span>
      ) : null}
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-[var(--kn-border)] bg-[var(--kn-surface-2)] px-1.5 font-mono text-[10px] text-[var(--kn-text-muted)]">
      {children}
    </kbd>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-[var(--kn-border)] bg-[var(--kn-surface-3)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--kn-text-muted)]">
      {children}
    </span>
  );
}
