import { Calculator } from "lucide-react";
import { currency, estimateTransactionCosts } from "@/lib/calculations";
import { HomeEstimate, ListingMatch } from "@/lib/types";

export function CashOutCalculator({ home, listing }: { home: HomeEstimate; listing: ListingMatch }) {
  const costs = estimateTransactionCosts(listing.priceEstimate);
  const grossDifference = home.valueMid - listing.priceEstimate;
  const possibleCashLeft = grossDifference - costs;

  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-green/10 text-green">
          <Calculator className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink/56">Cash-out estimate</p>
          <h3 className="text-lg font-semibold text-ink">{listing.suburb} scenario</h3>
        </div>
      </div>

      <dl className="mt-5 space-y-3 text-sm">
        <Row label="Current home estimate" value={currency(home.valueMid)} />
        <Row label="Target property price" value={currency(listing.priceEstimate)} />
        <Row label="Gross difference" value={currency(grossDifference)} />
        <Row label="Estimated costs" value={`-${currency(costs)}`} />
      </dl>

      <div className="mt-5 rounded-lg bg-green/10 p-4">
        <p className="text-sm font-semibold text-green">Possible cash left</p>
        <p className="mt-1 text-3xl font-semibold text-ink">{currency(possibleCashLeft)}</p>
        <p className="mt-2 text-sm leading-6 text-ink/62">Before transaction costs, taxes, fees, lender approval, and final negotiated prices.</p>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-ink/8 pb-3">
      <dt className="text-ink/62">{label}</dt>
      <dd className="font-semibold text-ink">{value}</dd>
    </div>
  );
}
