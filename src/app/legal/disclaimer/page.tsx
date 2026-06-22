import { AppNav } from "@/components/AppNav";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export default function DisclaimerPage() {
  return (
    <>
      <AppNav />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Legal</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal text-ink">Disclaimer</h1>
        <div className="mt-6 space-y-4 text-base leading-7 text-ink/68">
          <p>SwapMeHome provides general informational estimates only.</p>
          <p>It is not a formal property valuation, financial advice, mortgage advice, legal advice, or a guaranteed home swap service.</p>
          <p>Listing data and price guides may change. Confirm details with the listing agent or source platform.</p>
        </div>
      </main>
      <DisclaimerBanner compact />
    </>
  );
}
