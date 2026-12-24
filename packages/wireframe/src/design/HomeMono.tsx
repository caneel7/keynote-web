import { Search, Plus, ChevronDown, ChevronRight, Bell } from 'lucide-react';
import { Themed } from './theme';
import { Logo, Avatar, AvatarStack, Kbd, Button, cx } from './ui';

type Mode = 'dark' | 'light';
type Project = { name: string; role: string; members: string[]; extra?: number; sprint?: number };
type Workspace = { name: string; projects: Project[] };
type Org = { name: string; role: string; canCreateWs: boolean; collapsed?: boolean; workspaces: Workspace[] };

const ORGS: Org[] = [
  {
    name: 'Acme',
    role: 'Owner',
    canCreateWs: true,
    workspaces: [
      {
        name: 'Engineering',
        projects: [
          { name: 'Mobile', role: 'project_admin', members: ['AM', 'RK', 'LP'], extra: 2, sprint: 4 },
          { name: 'Website', role: 'developer', members: ['MK', 'AM'], sprint: 3 },
        ],
      },
      { name: 'Marketing', projects: [{ name: 'Campaigns', role: 'viewer', members: ['LP', 'MK'], sprint: 2 }] },
    ],
  },
  { name: 'Globex', role: 'Member', canCreateWs: false, collapsed: true, workspaces: [{ name: 'Product', projects: [{ name: 'Research', role: 'developer', members: ['HP'] }] }] },
];

const EMPTY_ORGS: Org[] = [{ name: 'Acme', role: 'Owner', canCreateWs: true, workspaces: [{ name: 'General', projects: [] }] }];

function RoleBadge({ role }: { role: string }) {
  return (
    <span className="rounded-full border border-[var(--kn-border)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--kn-text-muted)]">
      {role}
    </span>
  );
}

function ProjectRow({ p }: { p: Project }) {
  return (
    <button className="group flex w-full items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-left hover:border-[var(--kn-border)] hover:bg-[var(--kn-surface)]">
      <span className="h-6 w-6 rounded-md border border-[var(--kn-border)] bg-[var(--kn-surface-3)]" />
      <span className="flex-1 text-[13px] font-medium text-[var(--kn-text)]">{p.name}</span>
      <span className="font-mono text-[11px] text-[var(--kn-text-subtle)]">{p.sprint ? `Active · Sprint ${p.sprint}` : 'No active sprint'}</span>
      <RoleBadge role={p.role} />
      <AvatarStack names={p.members} extra={p.extra} />
    </button>
  );
}

function OrgBlock({ org }: { org: Org }) {
  const collapsed = !!org.collapsed;
  return (
    <section className="rounded-xl border border-[var(--kn-border)] bg-[var(--kn-surface-2)]">
      {/* org bar */}
      <header className="flex items-center gap-2.5 border-b border-[var(--kn-border)] px-4 py-3">
        {collapsed ? <ChevronRight className="h-4 w-4 text-[var(--kn-text-subtle)]" /> : <ChevronDown className="h-4 w-4 text-[var(--kn-text-subtle)]" />}
        <span className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold" style={{ background: 'var(--kn-primary)', color: 'var(--kn-primary-fg)' }}>
          {org.name[0]}
        </span>
        <span className="text-[14px] font-semibold text-[var(--kn-text)]">{org.name}</span>
        <RoleBadge role={org.role} />
        <div className="flex-1" />
        {org.canCreateWs ? (
          <button className="flex items-center gap-1.5 rounded-md border border-[var(--kn-border)] bg-[var(--kn-surface)] px-2.5 py-1 text-[12px] font-medium text-[var(--kn-text-muted)] hover:text-[var(--kn-text)]">
            <Plus className="h-3.5 w-3.5" /> Workspace
          </button>
        ) : null}
      </header>

      {collapsed ? null : (
        <div className="flex flex-col gap-4 p-4">
          {org.workspaces.map((ws) => (
            <div key={ws.name}>
              <div className="mb-1.5 flex items-center gap-2 px-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--kn-text-subtle)]">{ws.name}</span>
                <div className="h-px flex-1 bg-[var(--kn-border)]" />
                {org.canCreateWs ? (
                  <button className="flex items-center gap-1 text-[11px] font-medium text-[var(--kn-text-subtle)] hover:text-[var(--kn-text)]">
                    <Plus className="h-3 w-3" /> Project
                  </button>
                ) : null}
              </div>
              {ws.projects.length ? (
                <div className="flex flex-col">
                  {ws.projects.map((p) => (
                    <ProjectRow key={p.name} p={p} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-[var(--kn-border-strong)] px-4 py-8 text-center">
                  <span className="text-[13px] font-medium text-[var(--kn-text)]">No projects yet</span>
                  <span className="max-w-xs text-[12px] text-[var(--kn-text-muted)]">Projects hold your boards, sprints and work items.</span>
                  <div className="mt-1">
                    <Button variant="primary">
                      <Plus className="h-4 w-4" /> Create your first project
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function Home({ mode = 'light', empty = false }: { mode?: Mode; empty?: boolean }) {
  const orgs = empty ? EMPTY_ORGS : ORGS;
  return (
    <Themed mode={mode}>
      <div className="flex h-full flex-col">
        {/* top bar */}
        <header className="flex h-14 shrink-0 items-center gap-4 border-b border-[var(--kn-border)] px-5">
          <Logo />
          <div className="mx-auto flex h-8 w-full max-w-md items-center gap-2 rounded-lg border border-[var(--kn-border)] bg-[var(--kn-surface)] px-3 text-[13px] text-[var(--kn-text-subtle)]">
            <Search className="h-3.5 w-3.5" />
            <span className="flex-1">Search or jump to…</span>
            <Kbd>⌘K</Kbd>
          </div>
          <Bell className="h-4 w-4 text-[var(--kn-text-muted)]" />
          <Avatar initials="HP" />
        </header>

        {/* content */}
        <main className="flex-1 overflow-auto">
          <div className="mx-auto max-w-4xl px-6 py-8">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h1 className="text-[22px] font-semibold tracking-tight text-[var(--kn-text)]">Home</h1>
                <p className="mt-1 text-[13px] text-[var(--kn-text-muted)]">Your organizations, workspaces and projects.</p>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-56 items-center gap-2 rounded-lg border border-[var(--kn-border)] bg-[var(--kn-surface)] px-3 text-[13px] text-[var(--kn-text-subtle)]">
                  <Search className="h-3.5 w-3.5" /> Filter this list…
                </div>
                <Button variant="primary">
                  <Plus className="h-4 w-4" /> New project
                </Button>
              </div>
            </div>

            <div className={cx('flex flex-col gap-4')}>
              {orgs.map((org) => (
                <OrgBlock key={org.name} org={org} />
              ))}
            </div>

            <p className="mt-6 text-center text-[11px] text-[var(--kn-text-subtle)]">
              You only see organizations, workspaces and projects you're a member of.
            </p>
          </div>
        </main>
      </div>
    </Themed>
  );
}
