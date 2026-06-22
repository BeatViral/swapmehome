import { currency } from "@/lib/calculations";
import { SuburbComparison } from "@/lib/types";

export function SuburbComparisonTable({ suburbs }: { suburbs: SuburbComparison[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-ink/10 text-left">
          <thead className="bg-mist">
            <tr className="text-sm font-semibold text-ink/64">
              <th className="px-4 py-3">Suburb</th>
              <th className="px-4 py-3">Median</th>
              <th className="px-4 py-3">Lifestyle</th>
              <th className="px-4 py-3">Schools</th>
              <th className="px-4 py-3">Price fit</th>
              <th className="px-4 py-3">Overall</th>
              <th className="px-4 py-3">Signal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {suburbs.map((suburb) => (
              <tr key={suburb.suburb} className="align-top">
                <td className="px-4 py-4 font-semibold text-ink">{suburb.suburb}</td>
                <td className="px-4 py-4 text-ink/70">{currency(suburb.medianPrice)}</td>
                <ScoreCell score={suburb.safetyLifestyleFit} />
                <ScoreCell score={suburb.schoolFit} />
                <ScoreCell score={suburb.priceFit} />
                <ScoreCell score={suburb.overallFit} strong />
                <td className="max-w-[260px] px-4 py-4 text-sm leading-6 text-ink/62">{suburb.commuteLifestyleNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ScoreCell({ score, strong = false }: { score: number; strong?: boolean }) {
  return (
    <td className="px-4 py-4">
      <div className="flex min-w-[110px] items-center gap-3">
        <span className={strong ? "text-sm font-semibold text-ink" : "text-sm font-medium text-ink/68"}>{score}</span>
        <span className="h-2 flex-1 rounded-full bg-ink/8">
          <span className="block h-2 rounded-full bg-green" style={{ width: `${score}%` }} />
        </span>
      </div>
    </td>
  );
}
