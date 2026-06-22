"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Banknote, Home, RefreshCw, ShieldCheck, TrendingDown, TrendingUp } from "lucide-react";
import { compactCurrency } from "@/lib/calculations";
import { generateMockReport } from "@/lib/report";
import { ListingMatchCard } from "@/components/ListingMatchCard";
import { SignupGate } from "@/components/SignupGate";

const moveOptions = [
  {
    title: "Cash-out move",
    result: "Cheaper home, possible cash left.",
    icon: TrendingDown,
    tone: "from-green/18 to-sea/18 border-green/25 text-green"
  },
  {
    title: "Even-value move",
    result: "Similar value home.",
    icon: RefreshCw,
    tone: "from-blue/14 to-sea/18 border-blue/25 text-blue"
  },
  {
    title: "Safer suburb move",
    result: "Better lifestyle area.",
    icon: ShieldCheck,
    tone: "from-coral/14 to-gold/18 border-coral/25 text-coral"
  },
  {
    title: "Upgrade move",
    result: "Higher-value home, may need extra money.",
    icon: TrendingUp,
    tone: "from-violet/14 to-blue/14 border-violet/25 text-violet"
  }
];

export function PreviewReport() {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  const report = useMemo(() => {
    const params: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      params[key] = value;
    });

    return generateMockReport(params);
  }, [searchKey, searchParams]);

  const homeRows = [
    {
      item: "Estimated value",
      result: `${compactCurrency(report.home.valueLow)}-${compactCurrency(report.home.valueHigh)}`,
      icon: Home,
      accent: "text-blue bg-blue/10"
    },
    {
      item: "Mortgage owing",
      result: compactCurrency(report.home.mortgageOwing),
      icon: Banknote,
      accent: "text-gold bg-gold/18"
    },
    {
      item: "Estimated equity",
      result: `${compactCurrency(report.home.equityLow)}-${compactCurrency(report.home.equityHigh)}`,
      icon: ShieldCheck,
      accent: "text-green bg-green/10"
    }
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-white via-cyan-50 to-orange-50">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-semibold tracking-normal text-ink sm:text-5xl">Your Home Power</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink/66">
            Based on the current home and mortgage details entered.
          </p>

          <div className="mt-7 overflow-hidden rounded-lg border border-white/70 bg-white shadow-glow">
            <table className="min-w-full text-left">
              <thead className="bg-gradient-to-r from-blue/10 via-sea/10 to-gold/20 text-sm font-semibold text-ink/70">
                <tr>
                  <th className="px-4 py-3">Item</th>
                  <th className="px-4 py-3">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {homeRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <tr key={row.item}>
                      <td className="px-4 py-4 text-sm font-semibold text-ink">
                        <span className="inline-flex items-center gap-3">
                          <span className={`grid h-9 w-9 place-items-center rounded-lg ${row.accent}`}>
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          {row.item}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-lg font-semibold text-ink">{row.result}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Your Move Options</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">What your current home could turn into.</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {moveOptions.map((option) => {
            const Icon = option.icon;
            return (
            <article key={option.title} className={`rounded-lg border bg-gradient-to-br ${option.tone} p-5 shadow-sm`}>
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/80">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{option.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/62">{option.result}</p>
            </article>
            );
          })}
        </div>
      </section>

      <section id="listings" className="bg-white/72 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Matching Homes</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">Homes that fit those paths.</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {report.listings.slice(0, 3).map((listing) => (
            <ListingMatchCard key={listing.id} listing={listing} />
          ))}
        </div>
        </div>
      </section>

      <SignupGate />
    </>
  );
}
