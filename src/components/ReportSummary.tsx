import { Banknote, Gauge, Home, ShieldCheck } from "lucide-react";
import { currency } from "@/lib/calculations";
import { ReportModel } from "@/lib/types";
import { EquityChart } from "@/components/EquityChart";
import { GlassCard } from "@/components/GlassCard";
import { HomePowerCard } from "@/components/HomePowerCard";

export function ReportSummary({ report }: { report: ReportModel }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <HomePowerCard
          icon={Home}
          label="Estimated home value"
          value={`${currency(report.home.valueLow)}-${currency(report.home.valueHigh)}`}
          caption="Mock Domain estimate range. Not a formal valuation."
          accent="blue"
        />
        <HomePowerCard
          icon={Banknote}
          label="Mortgage owing"
          value={currency(report.home.mortgageOwing)}
          caption="Used to estimate equity and conservative move power."
          accent="gold"
        />
        <HomePowerCard
          icon={Gauge}
          label="Estimated equity"
          value={currency(report.home.equityMid)}
          caption="Current mid estimate minus mortgage owing."
          accent="green"
        />
        <HomePowerCard
          icon={ShieldCheck}
          label="Conservative move power"
          value={currency(report.home.conservativeMovePower)}
          caption="Low estimate minus mortgage owing before move costs."
          accent="sea"
        />
      </div>

      <GlassCard className="mt-6 grid gap-6 p-5 lg:grid-cols-[0.95fr_1.05fr] lg:p-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Your Home Power</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-normal text-ink sm:text-3xl">Current home into realistic move paths</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink/66">
            The preview uses your home estimate, mortgage owing, target suburbs, and move goal to sort properties into
            cash-out, even-value, safer-suburb, and upgrade paths.
          </p>
        </div>
        <EquityChart home={report.home} />
      </GlassCard>
    </section>
  );
}
