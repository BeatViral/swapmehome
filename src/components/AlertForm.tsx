"use client";

import { useState } from "react";
import { Bell, Check, Mail, MapPin, SlidersHorizontal } from "lucide-react";

export function AlertForm() {
  const [enabled, setEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <form onSubmit={submit} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Target suburbs</span>
          <span className="field-shell">
            <MapPin className="h-5 w-5 text-blue" aria-hidden="true" />
            <input defaultValue="Wollongbar, Alstonville, Ballina Heights" />
          </span>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Move type</span>
          <span className="field-shell">
            <SlidersHorizontal className="h-5 w-5 text-green" aria-hidden="true" />
            <select defaultValue="cash-out">
              <option value="cash-out">Cash-out candidate</option>
              <option value="even-value">Even-value candidate</option>
              <option value="safer-suburb">Safer suburb candidate</option>
              <option value="upgrade">Upgrade candidate</option>
            </select>
          </span>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Price range</span>
          <span className="field-shell">
            <SlidersHorizontal className="h-5 w-5 text-gold" aria-hidden="true" />
            <input defaultValue="$650,000 - $980,000" />
          </span>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-ink/72">Frequency</span>
          <span className="field-shell">
            <Mail className="h-5 w-5 text-sea" aria-hidden="true" />
            <select defaultValue="weekly">
              <option value="instant">Instant</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
          </span>
        </label>
      </div>

      <label className="mt-5 flex items-center justify-between gap-4 rounded-lg border border-ink/10 bg-mist px-4 py-3">
        <span>
          <span className="block text-sm font-semibold text-ink">Email alerts</span>
          <span className="text-sm text-ink/58">Send new matches when price and goal fit.</span>
        </span>
        <input
          checked={enabled}
          onChange={(event) => setEnabled(event.target.checked)}
          type="checkbox"
          className="h-5 w-5 accent-blue"
        />
      </label>

      <button type="submit" className="focus-ring mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-blue px-5 py-3 font-semibold text-white shadow-lift hover:bg-ink">
        {saved ? <Check className="h-5 w-5" aria-hidden="true" /> : <Bell className="h-5 w-5" aria-hidden="true" />}
        {saved ? "Alert saved" : "Create alert"}
      </button>
    </form>
  );
}
