import {
  HomeEstimate,
  HomeInput,
  ListingMatch,
  MoveBand,
  MoveGoal,
  MoveType
} from "@/lib/types";

const audFormatter = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  maximumFractionDigits: 0
});

export function currency(value: number) {
  return audFormatter.format(Math.round(value));
}

export function compactCurrency(value: number) {
  if (Math.abs(value) >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
  }

  return `$${Math.round(value / 1000)}k`;
}

export function parseMoney(value: string | number | undefined, fallback = 520000) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : fallback;
  }

  const parsed = Number(String(value ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function createHomeEstimate(input: Partial<HomeInput> = {}): HomeEstimate {
  const mortgageOwing = parseMoney(input.mortgageOwing, 520000);
  const address = input.address?.trim() || "12 Example Street, Goonellabah NSW";

  const baseValue = address.toLowerCase().includes("ballina")
    ? 980000
    : address.toLowerCase().includes("alstonville")
      ? 940000
      : 920000;

  const valueLow = baseValue - 40000;
  const valueHigh = baseValue + 30000;

  return {
    propertyId: "domain-mock-12-example-street",
    address,
    suburb: extractSuburb(address),
    state: "NSW",
    postcode: "2480",
    valueLow,
    valueMid: baseValue,
    valueHigh,
    mortgageOwing,
    equityLow: valueLow - mortgageOwing,
    equityMid: baseValue - mortgageOwing,
    equityHigh: valueHigh - mortgageOwing,
    conservativeMovePower: valueLow - mortgageOwing,
    estimateSource: "Mock Domain API"
  };
}

export function calculateMoveBands(home: HomeEstimate, moveGoal?: MoveGoal): MoveBand[] {
  const h = home.valueMid;

  const bands: MoveBand[] = [
    {
      id: "cash-out",
      title: "Cash-Out Move",
      shortLabel: "Cash-out",
      rangeLow: h * 0.6,
      rangeHigh: h * 0.85,
      outcome: "Cheaper homes that may release cash after selling and buying costs.",
      confidence: moveGoal === "cash-out" || moveGoal === "lower-mortgage" ? "High confidence" : "Medium confidence",
      accent: "green"
    },
    {
      id: "even-value",
      title: "Even-Value Move",
      shortLabel: "Even move",
      rangeLow: h * 0.9,
      rangeHigh: h * 1.05,
      outcome: "Similar-value properties that may avoid a major debt increase.",
      confidence: moveGoal === "even-value" ? "High confidence" : "Medium confidence",
      accent: "blue"
    },
    {
      id: "safer-suburb",
      title: "Safer Suburb Move",
      shortLabel: "Safer fit",
      rangeLow: h * 0.82,
      rangeHigh: h * 1.1,
      outcome: "Suburbs aligned with lifestyle, safety, school, or family goals.",
      confidence: moveGoal === "safer-suburb" || moveGoal === "better-schools" ? "High confidence" : "Medium confidence",
      accent: "sea"
    },
    {
      id: "upgrade",
      title: "Upgrade Move",
      shortLabel: "Upgrade",
      rangeLow: h * 1.05,
      rangeHigh: h * 1.3,
      outcome: "Higher-value homes that may require extra borrowing or savings.",
      confidence: moveGoal === "upgrade" ? "High confidence" : "Low confidence",
      accent: "gold"
    }
  ];

  return bands.map((band) => ({
    ...band,
    rangeLow: Math.round(band.rangeLow / 5000) * 5000,
    rangeHigh: Math.round(band.rangeHigh / 5000) * 5000
  }));
}

export function estimateTransactionCosts(targetPrice: number) {
  const sellingFees = 18500;
  const legalAndMoving = 9000;
  const stampDutyProxy = targetPrice * 0.032;
  const buffer = 12000;

  return Math.round((sellingFees + legalAndMoving + stampDutyProxy + buffer) / 1000) * 1000;
}

export function classifyListing(
  listing: Omit<ListingMatch, "moveType" | "cashOutEstimate" | "extraNeededEstimate" | "confidence" | "reasonSummary" | "warningSummary">,
  home: HomeEstimate,
  input: HomeInput
): ListingMatch {
  const costs = estimateTransactionCosts(listing.priceEstimate);
  const grossDifference = home.valueMid - listing.priceEstimate;
  const estimatedCashLeft = grossDifference - costs;
  const extraNeeded = listing.priceEstimate - home.valueMid + costs;
  const priceRatio = listing.priceEstimate / home.valueMid;
  const targetSuburbs = input.targetSuburbs.map((suburb) => suburb.toLowerCase());
  const suburbFit = targetSuburbs.length === 0 || targetSuburbs.includes(listing.suburb.toLowerCase());
  const bedroomFit = input.bedrooms ? listing.bedrooms >= input.bedrooms : true;

  let moveType: MoveType = "Even-Value Candidate";
  if (priceRatio <= 0.86) moveType = "Cash-Out Candidate";
  if (priceRatio > 1.05 && priceRatio <= 1.25) moveType = "Upgrade Candidate";
  if (priceRatio > 1.25) moveType = "Stretch Candidate";
  if ((input.moveGoal === "safer-suburb" || input.moveGoal === "better-schools") && suburbFit && priceRatio <= 1.1) {
    moveType = "Safer Suburb Candidate";
  }

  const priceScore = Math.max(0, 100 - Math.abs(1 - priceRatio) * 140);
  const goalScore = goalFitScore(moveType, input.moveGoal);
  const locationScore = suburbFit ? 94 : 68;
  const featureScore = bedroomFit ? 92 : 58;
  const lifestyleScore = listing.highlights.length >= 3 ? 88 : 74;
  const matchScore = Math.round(
    priceScore * 0.35 + goalScore * 0.25 + locationScore * 0.2 + featureScore * 0.1 + lifestyleScore * 0.1
  );

  const cashOutEstimate = estimatedCashLeft > 0 ? Math.round(estimatedCashLeft / 1000) * 1000 : undefined;
  const extraNeededEstimate = estimatedCashLeft <= 0 ? Math.round(extraNeeded / 1000) * 1000 : undefined;
  const confidence = listing.priceDisplay.toLowerCase().includes("guide")
    ? "Medium confidence"
    : matchScore >= 86
      ? "High confidence"
      : "Medium confidence";

  return {
    ...listing,
    moveType,
    matchScore: Math.max(45, Math.min(99, matchScore)),
    cashOutEstimate,
    extraNeededEstimate,
    confidence,
    reasonSummary: reasonFor(moveType, listing.suburb, input.moveGoal),
    warningSummary: warningFor(moveType, extraNeededEstimate, cashOutEstimate)
  };
}

function extractSuburb(address: string) {
  const parts = address.split(",").map((part) => part.trim());
  const suburbState = parts[1] ?? "Goonellabah NSW";
  return suburbState.replace(/\s+NSW.*/i, "").trim() || "Goonellabah";
}

function goalFitScore(moveType: MoveType, goal: MoveGoal) {
  const directMatches: Record<MoveGoal, MoveType[]> = {
    "cash-out": ["Cash-Out Candidate"],
    "safer-suburb": ["Safer Suburb Candidate"],
    "lower-mortgage": ["Cash-Out Candidate", "Even-Value Candidate"],
    "even-value": ["Even-Value Candidate"],
    upgrade: ["Upgrade Candidate"],
    "better-schools": ["Safer Suburb Candidate"],
    "closer-family": ["Safer Suburb Candidate", "Even-Value Candidate"],
    "coastal-lifestyle": ["Safer Suburb Candidate", "Upgrade Candidate"]
  };

  return directMatches[goal].includes(moveType) ? 96 : moveType === "Stretch Candidate" ? 48 : 76;
}

function reasonFor(moveType: MoveType, suburb: string, goal: MoveGoal) {
  if (moveType === "Cash-Out Candidate") {
    return `This ${suburb} option sits well below the current home estimate and may leave a cash buffer before final costs.`;
  }

  if (moveType === "Safer Suburb Candidate") {
    return `This lines up with the ${goal === "better-schools" ? "school and lifestyle" : "safer-suburb"} goal while staying close to the reachable band.`;
  }

  if (moveType === "Upgrade Candidate") {
    return "This appears to be a lifestyle upgrade, but it may require more borrowing or savings.";
  }

  if (moveType === "Stretch Candidate") {
    return "The property is above the likely comfort range, so lender approval and buffers matter.";
  }

  return "The price is close to the current home estimate, making it a near-even move candidate.";
}

function warningFor(moveType: MoveType, extraNeeded?: number, cashOut?: number) {
  if (moveType === "Stretch Candidate") {
    return "Likely stretch. Confirm borrowing capacity before treating this as realistic.";
  }

  if (extraNeeded && extraNeeded > 0) {
    return `May need roughly ${currency(extraNeeded)} before final negotiated prices and lender approval.`;
  }

  if (cashOut && cashOut > 0) {
    return "Cash-left figure is before taxes, fees, lender rules, and final negotiated sale price.";
  }

  return "Estimate only. Listing data and price guides may change.";
}
