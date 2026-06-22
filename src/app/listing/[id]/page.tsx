import Link from "next/link";
import { ArrowLeft, Bath, BedDouble, Car, ExternalLink, MapPin } from "lucide-react";
import { AppNav } from "@/components/AppNav";
import { CashOutCalculator } from "@/components/CashOutCalculator";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { ListingMatchCard } from "@/components/ListingMatchCard";
import { currency } from "@/lib/calculations";
import { baseListings } from "@/lib/mock-data";
import { generateMockReport } from "@/lib/report";

export function generateStaticParams() {
  return baseListings.map((listing) => ({ id: listing.id }));
}

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = generateMockReport();
  const listing = report.listings.find((item) => item.id === id) ?? report.listings[0];

  return (
    <>
      <AppNav />
      <main>
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link href="/preview#listings" className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to report
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm">
                <img src={listing.imageUrl} alt={`${listing.propertyType} in ${listing.suburb}`} className="aspect-[16/9] w-full object-cover" />
                <div className="p-5">
                  <p className="text-sm font-semibold text-blue">{listing.moveType}</p>
                  <h1 className="mt-2 text-4xl font-semibold tracking-normal text-ink">{listing.address}</h1>
                  <p className="mt-2 inline-flex items-center gap-2 text-ink/62">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {listing.suburb}, {listing.state} {listing.postcode}
                  </p>
                  <p className="mt-4 text-3xl font-semibold text-ink">{listing.priceDisplay}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-ink/66">
                    <span className="inline-flex items-center gap-2">
                      <BedDouble className="h-4 w-4" aria-hidden="true" />
                      {listing.bedrooms} beds
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Bath className="h-4 w-4" aria-hidden="true" />
                      {listing.bathrooms} baths
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Car className="h-4 w-4" aria-hidden="true" />
                      {listing.parking} parking
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
                <h2 className="text-2xl font-semibold tracking-normal text-ink">Why it fits</h2>
                <p className="mt-3 text-base leading-7 text-ink/66">{listing.reasonSummary}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {listing.highlights.map((highlight) => (
                    <div key={highlight} className="rounded-lg border border-ink/10 bg-mist px-4 py-3 text-sm font-semibold text-ink/68">
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-5">
              <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-ink/54">Match score</p>
                <p className="mt-2 text-5xl font-semibold text-ink">{listing.matchScore}%</p>
                <p className="mt-3 text-sm leading-6 text-ink/62">{listing.warningSummary}</p>
                <Link href={listing.listingUrl} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-white shadow-lift hover:bg-ink">
                  Source listing
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-ink/54">Move estimate</p>
                <p className="mt-2 text-2xl font-semibold text-ink">
                  {listing.cashOutEstimate ? `${currency(listing.cashOutEstimate)} possible cash left` : `${currency(listing.extraNeededEstimate ?? 0)} rough extra needed`}
                </p>
              </div>

              <CashOutCalculator home={report.home} listing={listing} />
            </aside>
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-semibold tracking-normal text-ink">More options</h2>
            <div className="mt-5 grid gap-5 lg:grid-cols-3">
              {report.listings
                .filter((item) => item.id !== listing.id)
                .slice(0, 3)
                .map((item) => (
                  <ListingMatchCard key={item.id} listing={item} />
                ))}
            </div>
          </div>
        </section>
      </main>
      <DisclaimerBanner />
    </>
  );
}
