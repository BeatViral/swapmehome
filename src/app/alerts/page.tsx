import { AppNav } from "@/components/AppNav";
import { AlertForm } from "@/components/AlertForm";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export default function AlertsPage() {
  return (
    <>
      <AppNav />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Alerts</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal text-ink sm:text-5xl">Watch for new matching options.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink/66">
          Track target suburbs, price bands, and move types with mocked alert persistence.
        </p>
        <div className="mt-8">
          <AlertForm />
        </div>
      </main>
      <DisclaimerBanner compact />
    </>
  );
}
