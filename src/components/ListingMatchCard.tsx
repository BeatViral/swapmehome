import Link from "next/link";
import { ArrowUpRight, Bath, BedDouble, Car, Heart, ShieldAlert } from "lucide-react";
import { currency } from "@/lib/calculations";
import { ListingMatch } from "@/lib/types";

export function ListingMatchCard({ listing }: { listing: ListingMatch }) {
  return (
    <article className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="relative aspect-[16/10] bg-ink/5">
        <img src={listing.imageUrl} alt={`${listing.propertyType} in ${listing.suburb}`} className="h-full w-full object-cover" />
        <div className="absolute left-3 top-3 rounded-md bg-white/92 px-3 py-1.5 text-sm font-semibold text-ink shadow-sm">
          {listing.matchScore}% match
        </div>
        <div className="absolute bottom-3 left-3 rounded-md bg-ink/86 px-3 py-1.5 text-sm font-semibold text-white">
          {listing.moveType}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue">{listing.suburb}</p>
            <h3 className="mt-1 text-lg font-semibold text-ink">{listing.address}</h3>
          </div>
          <button
            type="button"
            className="focus-ring grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-ink/10 text-ink/58 transition hover:border-rose/30 hover:bg-rose/8 hover:text-rose"
            aria-label="Save listing"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-2xl font-semibold tracking-normal text-ink">{listing.priceDisplay}</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm font-medium text-ink/62">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4" aria-hidden="true" />
            {listing.bedrooms}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-4 w-4" aria-hidden="true" />
            {listing.bathrooms}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Car className="h-4 w-4" aria-hidden="true" />
            {listing.parking}
          </span>
        </div>

        <div className="mt-4 rounded-lg border border-ink/10 bg-mist p-3">
          <p className="text-sm leading-6 text-ink/70">{listing.reasonSummary}</p>
          <p className="mt-2 inline-flex items-start gap-2 text-sm leading-6 text-ink/58">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            {listing.warningSummary}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {listing.highlights.slice(0, 3).map((highlight) => (
            <span key={highlight} className="rounded-md bg-ink/5 px-2.5 py-1 text-xs font-semibold text-ink/64">
              {highlight}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-ink">
            {listing.cashOutEstimate
              ? `${currency(listing.cashOutEstimate)} possible cash left`
              : `${currency(listing.extraNeededEstimate ?? 0)} rough extra needed`}
          </p>
          <Link href={`/listing/${listing.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-ink">
            Analyse
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
