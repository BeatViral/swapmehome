import Link from "next/link";
import { ArrowRight, BrainCircuit, Calculator, Home, MapPinned, ShieldCheck } from "lucide-react";
import { AppNav } from "@/components/AppNav";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { HeroSection } from "@/components/HeroSection";
import { ListingMatchCard } from "@/components/ListingMatchCard";
import { MovePathCard } from "@/components/MovePathCard";
import { generateMockReport } from "@/lib/report";

const problemCards = [
  "You search blindly.",
  "You do not know your real move power.",
  "You do not know which suburbs fit your equity.",
  "You do not know if a cheaper move could free cash.",
  "You do not know if an upgrade needs extra borrowing."
];

const steps = [
  { title: "Enter your home", icon: Home, copy: "Address, mortgage owing, move goal, and target areas." },
  { title: "Estimate move power", icon: Calculator, copy: "Home value range, equity range, and conservative move power." },
  { title: "Classify options", icon: BrainCircuit, copy: "Mock listings sorted into cash-out, even, safer-suburb, and upgrade paths." }
];

export default function HomePage() {
  const report = generateMockReport();

  return (
    <>
      <AppNav />
      <main>
        <HeroSection />

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">The problem</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">You should not have to guess your next move.</h2>
              <p className="mt-4 text-base leading-7 text-ink/66">
                Most property sites start with listings. SwapMeHome starts with your home, your mortgage, and your goals.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {problemCards.map((card) => (
                <div key={card} className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold text-ink">{card}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white/68 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Move paths</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">Your home is your move power.</h2>
            </div>
            <Link href="/preview" className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-ink">
              Open preview report
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {report.moveBands.map((band) => (
              <MovePathCard key={band.id} band={band} />
            ))}
          </div>
        </section>

        <section className="bg-ink py-12 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sea">Example matches</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-normal">Listings interpreted through your current home.</h2>
              </div>
              <MapPinned className="hidden h-10 w-10 text-sea sm:block" aria-hidden="true" />
            </div>
            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              {report.listings.slice(0, 3).map((listing) => (
                <ListingMatchCard key={listing.id} listing={listing} />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green">Ready</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink">Find out where your home could take you.</h2>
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
