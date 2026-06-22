import Link from "next/link";
import { ArrowRight, Bell, Download, FileText, Heart } from "lucide-react";

const unlocks = [
  { label: "Full report", icon: FileText },
  { label: "Saved homes", icon: Heart },
  { label: "Alerts", icon: Bell },
  { label: "PDF export", icon: Download }
];

export function SignupGate() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-lg bg-ink p-6 text-white shadow-soft sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sea">Unlock your report</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-normal sm:text-3xl">Save this move plan and track better matches.</h2>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:min-w-[470px]">
          {unlocks.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3 rounded-lg border border-white/12 bg-white/8 px-3 py-3 text-sm font-semibold">
                <Icon className="h-4 w-4 text-sea" aria-hidden="true" />
                {item.label}
              </div>
            );
          })}
          <Link
            href="/auth"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:bg-sea sm:col-span-2"
          >
            Create free account
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
