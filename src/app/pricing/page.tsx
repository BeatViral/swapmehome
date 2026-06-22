import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AppNav } from "@/components/AppNav";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

const tiers = [
  {
    name: "Free",
    price: "$0",
    features: ["Home power preview", "Three option teasers", "Basic report", "Mock listings"]
  },
  {
    name: "Free account",
    price: "$0",
    features: ["Save report", "Save listings", "View more options", "Alerts"]
  },
  {
    name: "Premium report",
    price: "$19-$49",
    features: ["Full PDF", "Suburb comparison", "Cost estimate", "AI summary"]
  }
];

export default function PricingPage() {
  return (
    <>
      <AppNav />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Pricing</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal text-ink sm:text-5xl">Simple paths from preview to premium report.</h1>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article key={tier.name} className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-ink">{tier.name}</h2>
              <p className="mt-3 text-4xl font-semibold text-ink">{tier.price}</p>
              <ul className="mt-6 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-ink/66">
                    <Check className="h-5 w-5 shrink-0 text-green" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/preview" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue px-4 py-3 font-semibold text-white hover:bg-ink">
                Start preview
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </main>
      <DisclaimerBanner />
    </>
  );
}
