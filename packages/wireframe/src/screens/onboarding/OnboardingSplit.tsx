import { ChevronDown, Plus } from 'lucide-react';
import { Logo, Field, Button, WireTag } from '../../components/wire';

function Preview({ step }: { step: number }) {
  return (
    <div className="relative hidden w-1/2 shrink-0 flex-col justify-center bg-neutral-900 p-12 lg:flex">
      <Logo tone="light" />
      <div className="mt-10 rounded-2xl border border-white/10 bg-white p-5 shadow-2xl">
        <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-neutral-300">Live preview</div>
        <div className="flex items-center gap-2 py-1.5">
          <span className="h-6 w-6 rounded-md bg-neutral-300" />
          <span className="text-[14px] font-bold text-neutral-800">{step >= 1 ? 'Acme' : 'Your organization'}</span>
        </div>
        {step >= 2 ? (
          <div className="ml-2.5 border-l border-neutral-200 pl-3.5">
            <div className="py-1 text-[10px] font-bold uppercase tracking-wide text-neutral-400">General</div>
            <div className="flex items-center gap-2 rounded-md bg-neutral-50 px-2.5 py-2">
              <span className="h-4 w-4 rounded bg-neutral-300" />
              <span className="text-[12px] font-semibold text-neutral-700">Mobile App</span>
            </div>
          </div>
        ) : (
          <div className="ml-2.5 rounded-md border border-dashed border-neutral-200 px-3 py-5 text-center text-[11px] text-neutral-300">
            Workspace &amp; projects appear here
          </div>
        )}
        {step >= 3 ? (
          <div className="mt-3.5 flex items-center gap-2 border-t border-neutral-100 pt-3">
            <span className="text-[11px] text-neutral-400">Team</span>
            {['A', 'R', 'M'].map((x) => (
              <span
                key={x}
                className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-200 text-[9px] font-semibold text-neutral-600"
              >
                {x}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-white/50">
        Watch your workspace take shape as you fill it in.
      </p>
    </div>
  );
}

function InviteRow() {
  return (
    <div className="flex gap-2">
      <span className="flex h-10 flex-1 items-center rounded-lg border border-neutral-300 px-3 text-[13px] text-neutral-400">
        teammate@company.com
      </span>
      <span className="flex h-10 w-28 items-center justify-between rounded-lg border border-neutral-300 px-3 text-[13px] text-neutral-600">
        Developer <ChevronDown className="h-4 w-4 text-neutral-400" />
      </span>
    </div>
  );
}

export function OnboardingSplit({ step = 1 }: { step?: 1 | 2 | 3 }) {
  return (
    <div className="flex h-screen bg-white text-neutral-800 antialiased">
      <Preview step={step} />
      <div className="flex w-full flex-col justify-center px-10 lg:w-1/2 lg:px-16">
        <div className="w-full max-w-[400px]">
          <div className="mb-2.5 text-[12px] font-semibold uppercase tracking-wider text-neutral-400">Step {step} of 3</div>

          {step === 1 ? (
            <>
              <h1 className="text-[22px] font-bold tracking-tight text-neutral-900">Name your organization</h1>
              <p className="mb-6 mt-1.5 text-[14px] text-neutral-500">Your company's home in Keynote.</p>
              <div className="flex flex-col gap-4">
                <Field label="Organization name" placeholder="Acme Inc" hint="A default workspace is created for you." />
                <Button variant="primary" full>
                  Continue
                </Button>
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <h1 className="text-[22px] font-bold tracking-tight text-neutral-900">Add your first project</h1>
              <p className="mb-6 mt-1.5 text-[14px] text-neutral-500">Projects are where work gets tracked.</p>
              <div className="flex flex-col gap-4">
                <Field label="Project name" placeholder="Mobile App" />
                <div className="flex gap-2">
                  <Button variant="secondary">Back</Button>
                  <Button variant="primary" full>
                    Continue
                  </Button>
                </div>
              </div>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <h1 className="text-[22px] font-bold tracking-tight text-neutral-900">Invite your team</h1>
              <p className="mb-6 mt-1.5 text-[14px] text-neutral-500">Add people to Acme — or do this later.</p>
              <div className="flex flex-col gap-2.5">
                <InviteRow />
                <InviteRow />
                <button
                  type="button"
                  className="flex w-fit items-center gap-1.5 text-[13px] font-medium text-neutral-500 hover:text-neutral-800"
                >
                  <Plus className="h-4 w-4" /> Add another
                </button>
              </div>
              <div className="mt-7 flex items-center gap-2">
                <Button variant="ghost">Skip for now</Button>
                <div className="flex-1" />
                <Button variant="primary">Finish &amp; go to board</Button>
              </div>
            </>
          ) : null}
        </div>
      </div>
      <WireTag />
    </div>
  );
}
