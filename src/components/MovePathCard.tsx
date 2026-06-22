import Link from "next/link";
import { ArrowUpRight, Banknote, RefreshCw, ShieldCheck, TrendingDown } from "lucide-react";
import { compactCurrency } from "@/lib/calculations";
import { MoveBand } from "@/lib/types";
import { cn } from "@/lib/ui";

const accents = {
  green: "border-green/24 bg-green/8 text-green",
  blue: "border-blue/24 bg-blue/8 text-blue",
  sea: "border-sea/40 bg-sea/16 text-ink",
  gold: "border-gold/30 bg-gold/10 text-gold",
  rose: "border-rose/24 bg-rose/8 text-rose"
};

export function MovePathCard({ band }: { band: MoveBand }) {
  const Icon = band.id === "cash-out" ? TrendingDown : band.id === "even-value" ? RefreshCw : band.id === "safer-suburb" ? ShieldCheck : Banknote;

  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-lg border", accents[band.accent])}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="rounded-md bg-ink/5 px-2.5 py-1 text-xs font-semibold text-ink/66">{band.confidence}</span>
      </div>
      <h3 className="mt-5 text-lg font-semibold text-ink">{band.title}</h3>
      <p className="mt-2 text-2xl font-semibold text-ink">
        {compactCurrency(band.rangeLow)}-{compactCurrency(band.rangeHigh)}
      </p>
      <p className="mt-3 min-h-[72px] text-sm leading-6 text-ink/64">{band.outcome}</p>
      <Link href="/preview#listings" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-ink">
        View matches
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
