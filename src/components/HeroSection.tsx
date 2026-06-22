"use client";

import { motion } from "framer-motion";
import { ArrowRight, Banknote, CheckCircle2, Home, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { currency } from "@/lib/calculations";
import { generateMockReport } from "@/lib/report";
import { GlassCard } from "@/components/GlassCard";
import { HomeOptionsForm } from "@/components/HomeOptionsForm";

export function HeroSection() {
  const report = generateMockReport();
  const bestListing = report.listings[0];

  return (
    <section
      className="relative overflow-hidden bg-ink"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(8,17,31,0.84) 0%, rgba(8,17,31,0.68) 44%, rgba(8,17,31,0.30) 100%), url('https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2400&q=85')",
        backgroundPosition: "center",
        backgroundSize: "cover"
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col justify-center text-white"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sea">AI-powered home move options</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal sm:text-5xl lg:text-6xl">SwapMeHome</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
            See what your current home could swap into. Enter your address, what you owe, and where you want to move.
          </p>
          <div className="mt-7 grid max-w-xl gap-3 sm:grid-cols-3">
            <Signal icon={Home} label="Home estimate" value={currency(report.home.valueMid)} />
            <Signal icon={Banknote} label="Equity" value={currency(report.home.equityMid)} />
            <Signal icon={MapPin} label="Best match" value={bestListing.suburb} />
          </div>
          <Link href="#options-form" className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:bg-sea">
            Show My Home Options
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        <div id="options-form" className="grid gap-5 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55, ease: "easeOut" }}
          >
            <GlassCard className="p-5" style={{ background: "rgba(255, 255, 255, 0.96)" }}>
              <div className="mb-5">
                <p className="text-sm font-semibold text-blue">No signup needed</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-normal text-ink">Show my options</h2>
              </div>
              <HomeOptionsForm />
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.55, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <GlassCard tone="ink" className="p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-sea">Live preview</p>
                  <h2 className="mt-1 text-xl font-semibold">Your home power</h2>
                </div>
                <span className="rounded-md bg-green/16 px-3 py-1 text-sm font-semibold text-green">Mock data</span>
              </div>

              <div className="mt-5 space-y-3">
                <PreviewRow label="Current home value" value={`${currency(report.home.valueLow)}-${currency(report.home.valueHigh)}`} />
                <PreviewRow label="Mortgage owing" value={currency(report.home.mortgageOwing)} />
                <PreviewRow label="Estimated equity" value={currency(report.home.equityMid)} positive />
              </div>

              <div className="mt-5 grid gap-3">
                {report.moveBands.map((band) => (
                  <div key={band.id} className="rounded-lg border border-white/12 bg-white/8 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-white">{band.shortLabel}</span>
                      <span className="text-sm text-white/70">
                        {currency(band.rangeLow)}-{currency(band.rangeHigh)}
                      </span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-white/10">
                      <div className="h-2 rounded-full bg-sea" style={{ width: `${band.id === "upgrade" ? 54 : band.id === "cash-out" ? 86 : 72}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-lg border border-green/20 bg-green/10 p-4">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green" aria-hidden="true" />
                  <p className="text-sm leading-6 text-white/78">
                    {bestListing.suburb} currently looks like the strongest {bestListing.moveType.toLowerCase()} at {bestListing.matchScore}% match.
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Signal({ icon: Icon, label, value }: { icon: typeof Home; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/12 bg-white/10 p-3 backdrop-blur">
      <Icon className="h-5 w-5 text-sea" aria-hidden="true" />
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/58">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function PreviewRow({ label, value, positive = false }: { label: string; value: string; positive?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-white/12 bg-white/8 px-4 py-3">
      <span className="text-sm text-white/68">{label}</span>
      <span className={positive ? "inline-flex items-center gap-1.5 text-sm font-semibold text-green" : "text-sm font-semibold text-white"}>
        {positive && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
        {value}
      </span>
    </div>
  );
}
