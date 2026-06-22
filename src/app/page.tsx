import Link from "next/link";
import { ArrowRight, Calculator, FileText, Home, ShieldCheck } from "lucide-react";
import { AppNav } from "@/components/AppNav";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { HeroSection } from "@/components/HeroSection";

const steps = [
  { title: "Enter your home", icon: Home, copy: "Start with your current address, mortgage owing, and the place you would rather live." },
  { title: "See your home power", icon: Calculator, copy: "Get a simple value range, mortgage view, and estimated equity range." },
  { title: "Compare move paths", icon: FileText, copy: "Review cash-out, even-value, safer suburb, and upgrade options before looking at homes." }
];

export default function HomePage() {
  return (
    <>
      <AppNav />
      <main>
        <HeroSection />

        <section className="bg-white/68 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">Start with the home you already own.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-blue/10 text-blue">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink/62">{step.copy}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Example report</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">Simple first, detailed only when useful.</h2>
              <p className="mt-4 text-base leading-7 text-ink/66">
                SwapMeHome starts with a plain result: estimated value, mortgage owing, and estimated equity. Then it
                explains the move paths before showing matching homes.
              </p>
            </div>
            <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
              <h3 className="text-xl font-semibold text-ink">Your Home Power</h3>
              <div className="mt-4 overflow-hidden rounded-lg border border-ink/10">
                <table className="min-w-full text-left text-sm">
                  <tbody className="divide-y divide-ink/10">
                    <tr>
                      <td className="bg-mist px-4 py-3 font-semibold text-ink/66">Estimated value</td>
                      <td className="px-4 py-3 font-semibold text-ink">$880k-$950k</td>
                    </tr>
                    <tr>
                      <td className="bg-mist px-4 py-3 font-semibold text-ink/66">Mortgage owing</td>
                      <td className="px-4 py-3 font-semibold text-ink">$520k</td>
                    </tr>
                    <tr>
                      <td className="bg-mist px-4 py-3 font-semibold text-ink/66">Estimated equity</td>
                      <td className="px-4 py-3 font-semibold text-ink">$360k-$430k</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {["Cash-out move", "Even-value move", "Safer suburb move", "Upgrade move"].map((option) => (
                  <div key={option} className="rounded-lg border border-ink/10 bg-mist px-4 py-3 text-sm font-semibold text-ink">
                    {option}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green">Ready</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">See what your current home could turn into.</h2>
            </div>
            <Link href="/preview" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue px-5 py-3 font-semibold text-white shadow-lift hover:bg-ink lg:mt-0">
              Show My Home Options
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <DisclaimerBanner />
    </>
  );
}
