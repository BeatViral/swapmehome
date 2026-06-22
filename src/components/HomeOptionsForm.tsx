"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Banknote, BedDouble, Home, Loader2, MapPin, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { goalOptions } from "@/lib/mock-data";

const formSchema = z.object({
  address: z.string().min(5, "Enter your current address"),
  mortgageOwing: z.string().min(1, "Enter what you owe"),
  moveGoal: z.enum([
    "cash-out",
    "safer-suburb",
    "lower-mortgage",
    "even-value",
    "upgrade",
    "better-schools",
    "closer-family",
    "coastal-lifestyle"
  ]),
  targetSuburbs: z.string().optional(),
  bedrooms: z.string().optional(),
  lifestylePriorities: z.string().optional()
});

type FormValues = z.infer<typeof formSchema>;

const defaults: FormValues = {
  address: "12 Example Street, Goonellabah NSW",
  mortgageOwing: "520000",
  moveGoal: "cash-out",
  targetSuburbs: "Wollongbar, Alstonville, Ballina Heights",
  bedrooms: "3",
  lifestylePriorities: "Lower debt, quieter streets, family space"
};

export function HomeOptionsForm({ compact = false }: { compact?: boolean }) {
  const [isNavigating, setIsNavigating] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: defaults
  });

  function onSubmit(values: FormValues) {
    setIsNavigating(true);
    const params = new URLSearchParams({
      address: values.address,
      mortgageOwing: values.mortgageOwing,
      moveGoal: values.moveGoal
    });

    if (values.targetSuburbs) params.set("targetSuburbs", values.targetSuburbs);
    if (values.bedrooms) params.set("bedrooms", values.bedrooms);
    if (values.lifestylePriorities) params.set("lifestylePriorities", values.lifestylePriorities);

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    window.location.assign(`${basePath}/preview/?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className={compact ? "grid gap-4 lg:grid-cols-2" : "grid gap-4"}>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Current address</span>
          <span className="field-shell">
            <Home className="h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
            <input {...register("address")} placeholder="12 Example Street, Goonellabah NSW" />
          </span>
          {errors.address && <span className="text-sm text-rose">{errors.address.message}</span>}
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Mortgage owing</span>
          <span className="field-shell">
            <Banknote className="h-5 w-5 shrink-0 text-green" aria-hidden="true" />
            <input {...register("mortgageOwing")} inputMode="numeric" placeholder="$520,000" />
          </span>
          {errors.mortgageOwing && <span className="text-sm text-rose">{errors.mortgageOwing.message}</span>}
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Move goal</span>
          <span className="field-shell">
            <Sparkles className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <select {...register("moveGoal")}>
              {goalOptions.map((goal) => (
                <option key={goal.value} value={goal.value}>
                  {goal.label}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Target areas</span>
          <span className="field-shell">
            <MapPin className="h-5 w-5 shrink-0 text-sea" aria-hidden="true" />
            <input {...register("targetSuburbs")} placeholder="Wollongbar, Alstonville, Ballina Heights" />
          </span>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Bedrooms needed</span>
          <span className="field-shell">
            <BedDouble className="h-5 w-5 shrink-0 text-ink/60" aria-hidden="true" />
            <input {...register("bedrooms")} inputMode="numeric" placeholder="3" />
          </span>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Lifestyle priorities</span>
          <span className="field-shell">
            <Sparkles className="h-5 w-5 shrink-0 text-green" aria-hidden="true" />
            <input {...register("lifestylePriorities")} placeholder="Lower debt, better schools, family space" />
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="focus-ring inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-blue px-5 py-3 text-base font-semibold text-white shadow-lift transition hover:bg-ink disabled:cursor-wait disabled:opacity-75"
        disabled={isNavigating}
      >
        {isNavigating ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <ArrowRight className="h-5 w-5" aria-hidden="true" />}
        Show My Home Options
      </button>
    </form>
  );
}
