import Link from "next/link";
import { Bell, FileText, Home, LayoutDashboard, Sparkles } from "lucide-react";

const navItems = [
  { href: "/preview", label: "Preview", icon: FileText },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/alerts", label: "Alerts", icon: Bell }
];

export function AppNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/55 bg-white/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink text-mist shadow-lift">
            <Home className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-semibold text-ink">SwapMeHome</span>
            <span className="hidden text-xs font-medium text-ink/54 sm:block">Home move options engine</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-lg border border-ink/10 bg-white/70 p-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-ink/70 transition hover:bg-ink hover:text-white"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/preview"
          className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white shadow-lift transition hover:bg-ink"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Show Options
        </Link>
      </div>
    </header>
  );
}
