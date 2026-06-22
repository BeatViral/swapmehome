import Link from "next/link";
import { Bell, FileText, Home, Plus, Search } from "lucide-react";
import { currency } from "@/lib/calculations";
import { ReportModel } from "@/lib/types";
import { HomePowerCard } from "@/components/HomePowerCard";
import { SavedListingCard } from "@/components/SavedListingCard";

export function DashboardShell({ report }: { report: ReportModel }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-ink sm:text-4xl">Saved move options</h1>
        </div>
        <Link href="/" className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-white shadow-lift hover:bg-ink">
          <Plus className="h-4 w-4" aria-hidden="true" />
          New report
        </Link>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <HomePowerCard icon={Home} label="Saved home" value={report.home.suburb} caption={report.home.address} accent="blue" />
        <HomePowerCard icon={FileText} label="Latest report" value={currency(report.home.valueMid)} caption="Mid estimate from mock data." accent="green" />
        <HomePowerCard icon={Bell} label="Active alerts" value="3" caption="Watching target suburbs and move types." accent="gold" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-ink">Recent matching options</h2>
              <p className="mt-1 text-sm text-ink/58">Sorted by fit against the current home profile.</p>
            </div>
            <Search className="h-5 w-5 text-ink/40" aria-hidden="true" />
          </div>
          <div className="mt-5 grid gap-3">
            {report.listings.slice(0, 3).map((listing) => (
              <SavedListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-semibold text-ink">Saved reports</h2>
          <div className="mt-5 space-y-3">
            {report.moveBands.map((band) => (
              <Link
                key={band.id}
                href="/report/demo-report"
                className="flex items-center justify-between gap-4 rounded-lg border border-ink/10 px-4 py-3 transition hover:border-blue/40 hover:bg-blue/5"
              >
                <span>
                  <span className="block font-semibold text-ink">{band.title}</span>
                  <span className="text-sm text-ink/58">{band.confidence}</span>
                </span>
                <span className="text-sm font-semibold text-blue">Open</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
