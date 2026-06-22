import { AppNav } from "@/components/AppNav";
import { CashOutCalculator } from "@/components/CashOutCalculator";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { ListingMatchCard } from "@/components/ListingMatchCard";
import { MovePathCard } from "@/components/MovePathCard";
import { ReportSummary } from "@/components/ReportSummary";
import { SignupGate } from "@/components/SignupGate";
import { SuburbComparisonTable } from "@/components/SuburbComparisonTable";
import { generateMockReport } from "@/lib/report";

type SearchParams = Record<string, string | string[] | undefined>;

export default async function PreviewPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const report = generateMockReport(params);
  const cashOutListing = report.listings.find((listing) => listing.cashOutEstimate) ?? report.listings[0];

  return (
    <>
      <AppNav />
      <main>
        <section className="bg-ink text-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sea">Options preview</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-normal sm:text-5xl">Your SwapMeHome Options Report</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-white/72">
              Estimate only. Not a formal valuation. Listing data and price guides may change.
            </p>
          </div>
        </section>

        <ReportSummary report={report} />

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Move paths</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">Four realistic ways to read the market.</h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {report.moveBands.map((band) => (
              <MovePathCard key={band.id} band={band} />
            ))}
          </div>
        </section>

        <section id="listings" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Best matching listings</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">Teaser options from mocked Domain data.</h2>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {report.listings.slice(0, 3).map((listing) => (
              <ListingMatchCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <CashOutCalculator home={report.home} listing={cashOutListing} />
          <div>
            <h2 className="text-2xl font-semibold tracking-normal text-ink">Suburb comparison</h2>
            <p className="mt-3 text-sm leading-6 text-ink/62">Median prices and lifestyle signals are placeholder values for the MVP.</p>
            <div className="mt-5">
              <SuburbComparisonTable suburbs={report.suburbs} />
            </div>
          </div>
        </section>

        <SignupGate />
      </main>
      <DisclaimerBanner />
    </>
  );
}
