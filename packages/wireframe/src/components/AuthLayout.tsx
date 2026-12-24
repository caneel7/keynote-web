import type { ReactNode } from 'react';
import { Logo, WireTag } from './wire';
import { BrandPanel } from './BrandPanel';

export function AuthLayout({
  children,
  footer,
  slide = 0,
}: {
  children: ReactNode;
  footer?: ReactNode;
  slide?: number;
}) {
  return (
    <div className="flex h-screen bg-white text-neutral-800 antialiased">
      <BrandPanel slide={slide} />
      <div className="flex w-full flex-col items-center justify-center px-6 lg:w-1/2">
        <div className="mb-8 lg:hidden">
          <Logo />
        </div>
        <div className="w-full max-w-[360px]">{children}</div>
        {footer ? <div className="mt-7 w-full max-w-[360px] text-[13px] text-neutral-500">{footer}</div> : null}
      </div>
      <WireTag />
    </div>
  );
}
