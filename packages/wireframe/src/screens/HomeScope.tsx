import { Plus, ChevronDown, ChevronRight } from 'lucide-react';
import { AvatarStack, Pill, TopBar, WireTag } from '../components/wire';

type Project = {
  name: string;
  role: string;
  status: string;
  avatars: string[];
  extra?: number;
};
type Workspace = { name: string; projects: Project[] };
type Org = {
  name: string;
  role: string;
  summary: string;
  expanded: boolean;
  workspaces: Workspace[];
};

const orgs: Org[] = [
  {
    name: 'Acme',
    role: 'owner',
    summary: '2 workspaces · 3 projects',
    expanded: true,
    workspaces: [
      {
        name: 'Engineering',
        projects: [
          { name: 'Mobile', role: 'project_admin', status: 'Active · Sprint 4', avatars: ['Amir M', 'Rhea K'], extra: 2 },
          { name: 'Website', role: 'developer', status: 'Active · Sprint 7', avatars: ['Rhea K'], extra: 2 },
        ],
      },
      {
        name: 'Marketing',
        projects: [{ name: 'Campaigns', role: 'viewer', status: 'Active · No sprint', avatars: ['Lena P'] }],
      },
    ],
  },
  {
    name: 'Globex',
    role: 'member',
    summary: '1 workspace · 1 project',
    expanded: false,
    workspaces: [],
  },
];

// First-run: org + default workspace exist, but no projects yet.
const emptyOrgs: Org[] = [
  {
    name: 'Acme',
    role: 'owner',
    summary: '1 workspace · 0 projects',
    expanded: true,
    workspaces: [{ name: 'General', projects: [] }],
  },
];

function ProjectRow({ p }: { p: Project }) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-2.5 border-b border-neutral-100 py-2.5 pl-16 pr-4 text-left last:border-b-0 hover:bg-neutral-50"
    >
      <span className="h-[22px] w-[22px] shrink-0 rounded-md bg-neutral-400" />
      <span className="text-sm font-semibold text-neutral-900">{p.name}</span>
      <Pill>{p.role}</Pill>
      <div className="flex-1" />
      <AvatarStack names={p.avatars} extra={p.extra} />
      <span className="flex min-w-[128px] items-center gap-1.5 text-[11px] text-neutral-500">
        <span className="h-[7px] w-[7px] rounded-full bg-neutral-500" />
        {p.status}
      </span>
    </button>
  );
}

export function HomeScope({ empty = false }: { empty?: boolean } = {}) {
  const data = empty ? emptyOrgs : orgs;
  return (
    <div className="flex h-screen flex-col bg-white text-neutral-800 antialiased">
      <TopBar leading="brand" />

      <main className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-8 py-6">
          {/* header */}
          <div className="flex items-end gap-3.5">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Home</h1>
              <p className="mt-0.5 text-[13px] text-neutral-500">Your organizations, workspaces and projects</p>
            </div>
            <div className="flex-1" />
            <div className="flex h-[34px] w-60 items-center rounded-lg border border-neutral-200 px-3 text-[13px] text-neutral-400">
              Filter this list…
            </div>
            <button
              type="button"
              className="flex h-[34px] items-center gap-1.5 rounded-lg bg-neutral-900 px-3.5 text-[13px] font-semibold text-white hover:bg-neutral-800"
            >
              <Plus className="h-4 w-4" /> New project
            </button>
          </div>

          {/* unified scope tree */}
          <div className="overflow-hidden rounded-xl border border-neutral-200">
            {data.map((org, oi) => (
              <div key={org.name} className={oi > 0 ? 'border-t border-neutral-200' : undefined}>
                {/* org bar — workspace creation lives here */}
                <div className="flex items-center gap-2.5 bg-neutral-50 px-3.5 py-3">
                  {org.expanded ? (
                    <ChevronDown className="h-4 w-4 text-neutral-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-neutral-500" />
                  )}
                  <span className="h-6 w-6 rounded-md bg-neutral-400" />
                  <span className="text-[15px] font-bold text-neutral-900">{org.name}</span>
                  <Pill>{org.role}</Pill>
                  <span className="text-[11px] text-neutral-400">{org.summary}</span>
                  <div className="flex-1" />
                  {/* workspace.create gating: owner/admin/creator only */}
                  {(org.role === 'owner' || org.role === 'admin' || org.role === 'creator') && (
                    <button
                      type="button"
                      className="h-7 rounded-md border border-neutral-300 bg-white px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                    >
                      + Workspace
                    </button>
                  )}
                </div>

                {org.expanded
                  ? org.workspaces.map((ws) => (
                      <div key={ws.name}>
                        {/* workspace row */}
                        <div className="flex items-center gap-2 border-b border-neutral-100 py-2 pl-10 pr-3.5">
                          <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
                          <span className="text-xs font-bold uppercase tracking-wide text-neutral-500">{ws.name}</span>
                          <div className="flex-1" />
                          <button
                            type="button"
                            className="h-[26px] rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-500 hover:bg-neutral-50"
                          >
                            + Project
                          </button>
                        </div>
                        {ws.projects.map((p) => (
                          <ProjectRow key={p.name} p={p} />
                        ))}
                        {ws.projects.length === 0 ? (
                          <div className="flex items-center gap-2.5 border-b border-neutral-100 py-4 pl-16 pr-4 last:border-b-0">
                            <span className="rounded-md border border-dashed border-neutral-300 px-2 py-1 text-[11px] text-neutral-400">
                              No projects yet
                            </span>
                            <button
                              type="button"
                              className="flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:underline"
                            >
                              <Plus className="h-3.5 w-3.5" /> Create your first project
                            </button>
                          </div>
                        ) : null}
                      </div>
                    ))
                  : null}
              </div>
            ))}
          </div>

          <p className="text-[11px] leading-relaxed text-neutral-400">
            Only orgs, workspaces and projects you&apos;re a member of appear — the app returns &ldquo;not found&rdquo;,
            never &ldquo;forbidden&rdquo;. A project click opens its Board. &ldquo;+ Workspace&rdquo; sits in the org bar
            (needs <code>workspace.create</code>); &ldquo;+ Project&rdquo; sits in the workspace row and page header
            (needs <code>project.create</code>).
          </p>
        </div>
      </main>
      <WireTag />
    </div>
  );
}
