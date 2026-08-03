import { Link, Outlet } from 'react-router-dom';
import { APP_CONTACT, APP_NAME } from '@/constants/app';
import { FOOTER_NAV, COMPANY_LINKS, SUPPORT_LINKS } from '@/constants/navigation';

/**
 * AppLayout — standard page shell (header + footer + routed content).
 *
 * The listing page renders its own sticky glass header inside <Outlet/>
 * (per its spec); this layout provides the shared brand footer and a
 * screen-reader-friendly skip target. Reusable by every future page.
 */
export function AppLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* Routed page content */}
      <main id="main" className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border bg-card/60">
        <div className="mx-auto grid w-full max-w-(--container-page) gap-10 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {/* Brand */}
          <div className="space-y-3">
            <p className="font-display text-lg font-bold text-primary">🍽 {APP_NAME}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Premium food delivery from the best kitchens in your neighborhood.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Explore
            </h3>
            <ul className="space-y-2">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-foreground/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Company
            </h3>
            <ul className="space-y-2">
              {COMPANY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-foreground/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Support
            </h3>
            <ul className="space-y-2">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-foreground/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 text-xs text-muted-foreground">
                {APP_CONTACT.email}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/70 py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {APP_NAME}. Crafted with care.
        </div>
      </footer>
    </div>
  );
}
