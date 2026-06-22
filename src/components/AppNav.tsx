import Link from "next/link";
import { Home, Sparkles } from "lucide-react";

export function AppNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/55 bg-white/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-blue via-sea to-green text-white shadow-lift">
            <Home className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-semibold text-ink">SwapMeHome</span>
            <span className="hidden text-xs font-medium text-ink/54 sm:block">Home move options engine</span>
          </span>
        </Link>

        <Link
          href="/#options-form"
          className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-blue via-sea to-green px-4 py-2.5 text-sm font-semibold text-white shadow-lift transition hover:scale-[1.02]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Show My Options
        </Link>
      </div>
    </header>
  );
}
