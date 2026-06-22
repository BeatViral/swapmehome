import { AlertTriangle } from "lucide-react";

export function DisclaimerBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div className="border-t border-ink/10 bg-white/82">
      <div className="mx-auto flex max-w-7xl gap-3 px-4 py-4 text-sm leading-6 text-ink/68 sm:px-6 lg:px-8">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
        <p>
          SwapMeHome provides general informational estimates only. It is not financial advice, property valuation
          advice, mortgage advice, legal advice, or a guarantee of sale, purchase, or swap outcome.
          {!compact && " Always seek advice from licensed professionals before making property or financial decisions."}
        </p>
      </div>
    </div>
  );
}
