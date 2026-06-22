import { Suspense } from "react";
import { AppNav } from "@/components/AppNav";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { PreviewReport } from "@/components/PreviewReport";

export default function PreviewPage() {
  return (
    <>
      <AppNav />
      <main>
        <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-10 text-ink">Loading options...</div>}>
          <PreviewReport />
        </Suspense>
      </main>
      <DisclaimerBanner />
    </>
  );
}
