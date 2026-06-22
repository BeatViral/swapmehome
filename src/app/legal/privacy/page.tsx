import { AppNav } from "@/components/AppNav";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export default function PrivacyPage() {
  return (
    <>
      <AppNav />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Legal</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal text-ink">Privacy</h1>
        <div className="mt-6 space-y-4 text-base leading-7 text-ink/68">
          <p>This MVP stores no real user data unless Supabase credentials are connected and persistence is implemented.</p>
          <p>Future production use should document address, mortgage, account, saved report, alert, and API usage handling.</p>
        </div>
      </main>
      <DisclaimerBanner compact />
    </>
  );
}
