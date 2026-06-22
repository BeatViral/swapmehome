"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { compactCurrency } from "@/lib/calculations";
import { generateMockReport } from "@/lib/report";
import { ListingMatchCard } from "@/components/ListingMatchCard";
import { SignupGate } from "@/components/SignupGate";

const moveOptions = [
  {
    title: "Cash-out move",
    result: "Cheaper home, possible cash left."
  },
  {
    title: "Even-value move",
    result: "Similar value home."
  },
  {
    title: "Safer suburb move",
    result: "Better lifestyle area."
  },
  {
    title: "Upgrade move",
    result: "Higher-value home, may need extra money."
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
      result: `${compactCurrency(report.home.valueLow)}-${compactCurrency(report.home.valueHigh)}`
    },
    {
      item: "Mortgage owing",
      result: compactCurrency(report.home.mortgageOwing)
    },
    {
      item: "Estimated equity",
      result: `${compactCurrency(report.home.equityLow)}-${compactCurrency(report.home.equityHigh)}`
    }
  ];

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-semibold tracking-normal text-ink sm:text-5xl">Your Home Power</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink/66">
            Based on the current home and mortgage details entered.
          </p>

          <div className="mt-7 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm">
            <table className="min-w-full text-left">
              <thead className="bg-mist text-sm font-semibold text-ink/62">
                <tr>
                  <th className="px-4 py-3">Item</th>
                  <th className="px-4 py-3">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {homeRows.map((row) => (
                  <tr key={row.item}>
                    <td className="px-4 py-4 text-sm font-semibold text-ink">{row.item}</td>
                    <td className="px-4 py-4 text-lg font-semibold text-ink">{row.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Your Move Options</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">What your current home could turn into.</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {moveOptions.map((option) => (
            <article key={option.title} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-ink">{option.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/62">{option.result}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="listings" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Matching Homes</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">Homes that fit those paths.</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {report.listings.slice(0, 3).map((listing) => (
            <ListingMatchCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <SignupGate />
    </>
  );
}
