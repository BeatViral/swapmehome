import { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/ui";

type GlassCardProps = ComponentPropsWithoutRef<"div"> & {
  tone?: "light" | "ink";
};

export function GlassCard({ className, tone = "light", ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border shadow-soft",
        tone === "light"
          ? "glass-surface border-white/60"
          : "ink-panel border-white/10 shadow-[0_22px_70px_rgba(8,17,31,0.25)]",
        className
      )}
      {...props}
    />
  );
}
