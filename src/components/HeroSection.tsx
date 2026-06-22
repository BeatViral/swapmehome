"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { HomeOptionsForm } from "@/components/HomeOptionsForm";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-white"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.82) 48%, rgba(255,255,255,0.26) 100%), linear-gradient(135deg, rgba(255,92,122,0.18) 0%, rgba(6,182,212,0.20) 48%, rgba(251,191,36,0.14) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85')",
        backgroundPosition: "center",
        backgroundSize: "cover"
      }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-5 px-4 py-5 sm:px-6 sm:py-10 lg:min-h-[calc(100vh-73px)] lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <h1 className="bg-gradient-to-r from-blue via-coral to-green bg-clip-text text-3xl font-semibold tracking-normal text-transparent sm:text-5xl lg:text-6xl">
            SwapMeHome
          </h1>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-normal text-ink sm:text-4xl lg:mt-5">
            See what your current home could turn into.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink/66 sm:text-lg sm:leading-8 lg:mt-5">
            Enter your address, what you owe, and where you would like to move. SwapMeHome shows cash-out moves,
            even-value moves, safer suburb options, and upgrade paths.
          </p>
        </motion.div>

        <div id="options-form">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55, ease: "easeOut" }}
          >
            <GlassCard className="overflow-hidden p-0 shadow-glow" style={{ background: "rgba(255, 255, 255, 0.96)" }}>
              <div className="h-2 bg-gradient-to-r from-coral via-gold to-sea" />
              <div className="p-4 sm:p-6">
              <div className="mb-4 sm:mb-5">
                <h2 className="text-xl font-semibold tracking-normal text-ink sm:text-2xl">Start with your current home</h2>
              </div>
              <HomeOptionsForm mode="simple" />
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
