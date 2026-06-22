import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { currency } from "@/lib/calculations";
import { ListingMatch } from "@/lib/types";

export function SavedListingCard({ listing }: { listing: ListingMatch }) {
  return (
    <div className="flex gap-4 rounded-lg border border-ink/10 bg-white p-3 shadow-sm">
      <img src={listing.imageUrl} alt={`${listing.suburb} property`} className="h-24 w-28 shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-blue">{listing.moveType}</p>
        <h3 className="mt-1 truncate font-semibold text-ink">{listing.suburb}</h3>
        <p className="mt-1 text-sm text-ink/62">{listing.priceDisplay}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">
            {listing.cashOutEstimate ? currency(listing.cashOutEstimate) : `${listing.matchScore}% match`}
          </p>
          <Link href={`/listing/${listing.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-blue">
            View
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
