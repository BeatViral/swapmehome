import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/ui";

type HomePowerCardProps = {
  label: string;
  value: string;
  caption: string;
  icon: LucideIcon;
  accent?: "blue" | "green" | "gold" | "rose" | "sea";
};

const accentClasses = {
  blue: "bg-blue/10 text-blue",
  green: "bg-green/10 text-green",
  gold: "bg-gold/12 text-gold",
  rose: "bg-rose/10 text-rose",
  sea: "bg-sea/18 text-ink"
};

export function HomePowerCard({ label, value, caption, icon: Icon, accent = "blue" }: HomePowerCardProps) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-ink/54">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-normal text-ink">{value}</p>
        </div>
        <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-lg", accentClasses[accent])}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/62">{caption}</p>
    </div>
  );
}
