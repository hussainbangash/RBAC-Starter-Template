import { signOut } from "@/auth";
import {
  canAccess,
  dashboardRoutes,
  requireUser,
  roleLabels,
} from "@/lib/permissions/roles";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  const visibleRoutes = dashboardRoutes.filter((route) =>
    canAccess(user.role, route.allowedRoles)
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        {/* Permanent sidebar from `lg` up; below that it lives in MobileNav's drawer. */}
        <aside className="hidden border-r border-slate-200 bg-white lg:block">
          <div className="border-b border-slate-200 px-6 py-5">
            <p className="text-sm font-medium text-slate-500">
              SaaS Admin
            </p>
            <h1 className="mt-1 text-xl font-bold text-slate-900">
              RBAC Dashboard
            </h1>
          </div>

          <NavLinks routes={visibleRoutes} />
        </aside>

        {/* min-w-0 stops wide children (tables) from forcing the grid wider. */}
        <div className="min-w-0">
          <header className="border-b border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <MobileNav routes={visibleRoutes} />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 sm:text-sm">
                    Signed in as
                  </p>
                  <h2 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                    {user.name}
                  </h2>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                {/* Email is long, so it only appears once there is room for it. */}
                <div className="hidden text-right md:block">
                  <p className="text-sm font-medium text-slate-900">
                    {user.email}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    {roleLabels[user.role]}
                  </p>
                </div>

                <form
                  action={async () => {
                    "use server";
                    await signOut({
                      redirectTo: "/login",
                    });
                  }}
                >
                  <button
                    type="submit"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Sign out
                  </button>
                </form>
              </div>
            </div>
          </header>

          <main className="px-4 py-8 sm:px-6">{children}</main>
        </div>
      </div>
    </div>
  );
}