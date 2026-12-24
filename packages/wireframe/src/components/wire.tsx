import type { ReactNode } from 'react';
import { Search, Bell, Home as HomeIcon } from 'lucide-react';

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function Avatar({ name, className }: { name?: string; className?: string }) {
  const initials = name
    ? name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '';
  return (
    <span
      title={name}
      className={cx(
        'inline-flex h-6 w-6 items-center justify-center rounded-full bg-neutral-300 text-[10px] font-medium text-neutral-600 ring-2 ring-white',
        className,
      )}
    >
      {initials}
    </span>
  );
}

export function AvatarStack({ names, extra }: { names: string[]; extra?: number }) {
  return (
    <span className="flex items-center">
      {names.map((n, i) => (
        <span key={n} className={cx(i > 0 && '-ml-2')}>
          <Avatar name={n} />
        </span>
      ))}
      {extra ? (
        <span className="-ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-neutral-200 text-[9px] font-medium text-neutral-500 ring-2 ring-white">
          +{extra}
        </span>
      ) : null}
    </span>
  );
}

/** Outlined role pill — shows the raw RBAC role key, low-fi style. */
export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-neutral-300 px-2 py-[1px] text-[11px] leading-5 text-neutral-600">
      {children}
    </span>
  );
}

export function TopBar({ leading = 'brand' }: { leading?: 'brand' | 'home' }) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-neutral-200 bg-white px-4">
      {leading === 'brand' ? (
        <div className="flex items-center gap-2">
          <span className="h-[26px] w-[26px] rounded-[7px] bg-neutral-900" />
          <span className="text-[16px] font-bold tracking-tight text-neutral-900">Keynote</span>
        </div>
      ) : (
        <button
          type="button"
          title="Back to Home"
          className="flex h-[34px] items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 text-[13px] font-semibold text-neutral-800 hover:bg-neutral-50"
        >
          <HomeIcon className="h-4 w-4 text-neutral-500" />
          Home
        </button>
      )}

      <div className="flex-1" />
      <div className="flex h-[34px] w-[420px] max-w-[42%] items-center gap-2 rounded-lg bg-neutral-100 px-3 text-[13px] text-neutral-400">
        <Search className="h-4 w-4" />
        Search projects, issues…
      </div>
      <div className="flex-1" />

      <button
        type="button"
        title="Notifications"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 text-neutral-400 hover:bg-neutral-50"
      >
        <Bell className="h-4 w-4" />
      </button>
      <span className="h-8 w-8 rounded-full bg-neutral-300" />
    </header>
  );
}

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const light = tone === 'light';
  return (
    <div className="flex items-center gap-2">
      <span className={cx('h-[26px] w-[26px] rounded-[7px]', light ? 'bg-white' : 'bg-neutral-900')} />
      <span className={cx('text-[17px] font-bold tracking-tight', light ? 'text-white' : 'text-neutral-900')}>
        Keynote
      </span>
    </div>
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
        <span className="text-[13px] font-medium text-neutral-700">{label}</span>
        {trailing}
      </span>
      <span className="flex h-10 items-center rounded-lg border border-neutral-300 bg-white px-3 text-[13px] text-neutral-400">
        {type === 'password' ? '••••••••' : placeholder}
      </span>
      {hint ? <span className="mt-1 block text-[11px] text-neutral-400">{hint}</span> : null}
    </label>
  );
}

export function Button({
  children,
  variant = 'primary',
  full = false,
  type = 'button',
}: {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  full?: boolean;
  type?: 'button' | 'submit';
}) {
  const variants = {
    primary: 'bg-neutral-900 text-white hover:bg-neutral-800',
    secondary: 'border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50',
    ghost: 'text-neutral-500 hover:text-neutral-800',
  };
  return (
    <button
      type={type}
      className={cx(
        'inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-[13px] font-semibold',
        variants[variant],
        full && 'w-full',
      )}
    >
      {children}
    </button>
  );
}

export function WireTag() {
  return (
    <div className="pointer-events-none fixed bottom-3 right-3 z-50 select-none rounded-full border border-dashed border-neutral-300 bg-white/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-neutral-400 backdrop-blur">
      Lo-fi wireframe
    </div>
  );
}
