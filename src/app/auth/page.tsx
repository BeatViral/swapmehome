import Link from "next/link";
import { ArrowRight, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { AppNav } from "@/components/AppNav";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { GlassCard } from "@/components/GlassCard";

export default function AuthPage() {
  return (
    <>
      <AppNav />
      <main className="mx-auto grid min-h-[calc(100vh-160px)] max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Free account</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-normal text-ink sm:text-5xl">Save the report and keep watching the market.</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-ink/66">
            Supabase Auth placeholders are ready for email/password, magic link, and Google login wiring.
          </p>
        </div>
        <GlassCard className="self-center p-5 sm:p-6">
          <div className="space-y-4">
            <button className="focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white px-4 py-3 font-semibold text-ink hover:border-blue/40 hover:bg-blue/5">
              <ShieldCheck className="h-5 w-5 text-blue" aria-hidden="true" />
              Continue with Google
            </button>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-ink/72">Email</span>
              <span className="field-shell">
                <Mail className="h-5 w-5 text-blue" aria-hidden="true" />
                <input placeholder="you@example.com" />
              </span>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-ink/72">Password</span>
              <span className="field-shell">
                <KeyRound className="h-5 w-5 text-green" aria-hidden="true" />
                <input type="password" placeholder="••••••••" />
              </span>
            </label>
            <button className="focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-blue px-4 py-3 font-semibold text-white shadow-lift hover:bg-ink">
              Create free account
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <Link href="/dashboard" className="block text-center text-sm font-semibold text-blue hover:text-ink">
              Open demo dashboard
            </Link>
          </div>
        </GlassCard>
      </main>
      <DisclaimerBanner compact />
    </>
  );
}
