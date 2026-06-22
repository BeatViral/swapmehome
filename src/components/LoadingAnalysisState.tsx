"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function LoadingAnalysisState() {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="grid h-10 w-10 place-items-center rounded-lg bg-blue/10 text-blue"
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </motion.span>
        <div>
          <p className="font-semibold text-ink">Analysing move options</p>
          <p className="text-sm text-ink/58">Mock valuation, move bands, and listing classification.</p>
        </div>
      </div>
      <div className="mt-5 space-y-3">
        {[0, 1, 2].map((item) => (
          <motion.div
            key={item}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: [0.35, 0.85, 0.35] }}
            transition={{ delay: item * 0.16, duration: 1.4, repeat: Infinity }}
            className="h-4 rounded-full bg-ink/10"
          />
        ))}
      </div>
    </div>
  );
}
