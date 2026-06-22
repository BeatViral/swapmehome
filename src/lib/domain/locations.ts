import { suburbComparisons } from "@/lib/mock-data";

export async function getSuburbComparison(suburbs: string[]) {
  const requested = suburbs.map((suburb) => suburb.toLowerCase());

  if (requested.length === 0) {
    return suburbComparisons;
  }

  return suburbComparisons.filter((suburb) => requested.includes(suburb.suburb.toLowerCase()));
}
