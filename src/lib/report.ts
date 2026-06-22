import { calculateMoveBands, classifyListing, createHomeEstimate, parseMoney } from "@/lib/calculations";
import { baseListings, defaultInput, suburbComparisons } from "@/lib/mock-data";
import { HomeInput, MoveGoal, ReportModel } from "@/lib/types";

export function normalizeInput(input: Partial<Record<string, string | string[] | number | undefined>> = {}): HomeInput {
  const targetSuburbs = toList(input.targetSuburbs ?? input.target ?? input.suburbs);
  const priorities = toList(input.lifestylePriorities ?? input.priorities);
  const bedrooms = Number(input.bedrooms);

  return {
    address: String(firstValue(input.address) ?? defaultInput.address),
    mortgageOwing: parseMoney(firstValue(input.mortgageOwing ?? input.mortgage), defaultInput.mortgageOwing),
    moveGoal: normalizeGoal(String(firstValue(input.moveGoal ?? input.goal) ?? defaultInput.moveGoal)),
    targetSuburbs: targetSuburbs.length > 0 ? targetSuburbs : defaultInput.targetSuburbs,
    bedrooms: Number.isFinite(bedrooms) && bedrooms > 0 ? bedrooms : defaultInput.bedrooms,
    lifestylePriorities: priorities.length > 0 ? priorities : defaultInput.lifestylePriorities
  };
}

export function generateMockReport(inputLike: Partial<Record<string, string | string[] | number | undefined>> = {}): ReportModel {
  const input = normalizeInput(inputLike);
  const home = createHomeEstimate(input);
  const moveBands = calculateMoveBands(home, input.moveGoal);
  const listings = baseListings
    .map((listing) => classifyListing(listing, home, input))
    .sort((a, b) => b.matchScore - a.matchScore);

  return {
    id: "demo-report",
    input,
    home,
    moveBands,
    listings,
    suburbs: suburbComparisons,
    generatedAt: new Date().toISOString()
  };
}

function normalizeGoal(goal: string): MoveGoal {
  const validGoals: MoveGoal[] = [
    "cash-out",
    "safer-suburb",
    "lower-mortgage",
    "even-value",
    "upgrade",
    "better-schools",
    "closer-family",
    "coastal-lifestyle"
  ];

  return validGoals.includes(goal as MoveGoal) ? (goal as MoveGoal) : defaultInput.moveGoal;
}

function toList(value: string | string[] | number | undefined) {
  if (Array.isArray(value)) {
    return value.flatMap((item) => String(item).split(",")).map(clean).filter(Boolean);
  }

  return String(value ?? "")
    .split(",")
    .map(clean)
    .filter(Boolean);
}

function clean(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function firstValue(value: string | string[] | number | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
