import { AppNav } from "@/components/AppNav";
import { CashOutCalculator } from "@/components/CashOutCalculator";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { ListingMatchCard } from "@/components/ListingMatchCard";
import { MovePathCard } from "@/components/MovePathCard";
import { ReportSummary } from "@/components/ReportSummary";
import { SuburbComparisonTable } from "@/components/SuburbComparisonTable";
import { generateMockReport } from "@/lib/report";

export function generateStaticParams() {
  return [{ id: "demo-report" }];
}

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  await params;
  const report = generateMockReport();
  const cashOutListing = report.listings.find((listing) => listing.cashOutEstimate) ?? report.listings[0];

  return (
    <>
      <AppNav />
      <main>
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Full report</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-normal text-ink sm:text-5xl">Your SwapMeHome Options Report</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-ink/66">
              Current home power, equity, move paths, matching listings, suburb comparison, cost assumptions, and action checklist.
            </p>
          </div>
        </section>

        <ReportSummary report={report} />

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-normal text-ink">Move paths</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {report.moveBands.map((band) => (
              <MovePathCard key={band.id} band={band} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-normal text-ink">Best matching listings</h2>
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {report.listings.slice(0, 3).map((listing) => (
              <ListingMatchCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <CashOutCalculator home={report.home} listing={cashOutListing} />
          <div>
            <h2 className="text-2xl font-semibold tracking-normal text-ink">Suburb comparison</h2>
            <div className="mt-5">
              <SuburbComparisonTable suburbs={report.suburbs} />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
            <h2 className="text-2xl font-semibold tracking-normal text-ink">Action checklist</h2>
            <ol className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                "Confirm your home value with an agent or valuer.",
                "Speak with a lender or broker.",
                "Shortlist realistic listings.",
                "Inspect target suburbs.",
                "Review costs and buffers.",
                "Get legal and conveyancing advice."
              ].map((item, index) => (
                <li key={item} className="rounded-lg border border-ink/10 bg-mist px-4 py-3 text-sm leading-6 text-ink/70">
                  <span className="font-semibold text-ink">{index + 1}. </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <DisclaimerBanner />
    </>
  );
}
