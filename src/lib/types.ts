export type MoveGoal =
  | "cash-out"
  | "safer-suburb"
  | "lower-mortgage"
  | "even-value"
  | "upgrade"
  | "better-schools"
  | "closer-family"
  | "coastal-lifestyle";

export type MoveType =
  | "Cash-Out Candidate"
  | "Even-Value Candidate"
  | "Safer Suburb Candidate"
  | "Upgrade Candidate"
  | "Stretch Candidate"
  | "Poor Fit";

export type Confidence = "High confidence" | "Medium confidence" | "Low confidence";

export type HomeInput = {
  address: string;
  mortgageOwing: number;
  moveGoal: MoveGoal;
  targetSuburbs: string[];
  bedrooms?: number;
  lifestylePriorities?: string[];
};

export type HomeEstimate = {
  propertyId: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  valueLow: number;
  valueMid: number;
  valueHigh: number;
  mortgageOwing: number;
  equityLow: number;
  equityMid: number;
  equityHigh: number;
  conservativeMovePower: number;
  estimateSource: "Mock Domain API";
};

export type MoveBand = {
  id: "cash-out" | "even-value" | "safer-suburb" | "upgrade";
  title: string;
  shortLabel: string;
  rangeLow: number;
  rangeHigh: number;
  outcome: string;
  confidence: Confidence;
  accent: "green" | "blue" | "sea" | "gold" | "rose";
};

export type ListingMatch = {
  id: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  priceDisplay: string;
  priceEstimate: number;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  propertyType: string;
  landSize?: number;
  listingUrl: string;
  imageUrl: string;
  moveType: MoveType;
  matchScore: number;
  cashOutEstimate?: number;
  extraNeededEstimate?: number;
  confidence: Confidence;
  reasonSummary: string;
  warningSummary: string;
  highlights: string[];
};

export type SuburbComparison = {
  suburb: string;
  medianPrice: number;
  safetyLifestyleFit: number;
  schoolFit: number;
  commuteLifestyleNote: string;
  priceFit: number;
  overallFit: number;
};

export type ReportModel = {
  id: string;
  input: HomeInput;
  home: HomeEstimate;
  moveBands: MoveBand[];
  listings: ListingMatch[];
  suburbs: SuburbComparison[];
  generatedAt: string;
};

export const moveGoalLabels: Record<MoveGoal, string> = {
  "cash-out": "Cash out",
  "safer-suburb": "Move to safer suburb",
  "lower-mortgage": "Lower my mortgage",
  "even-value": "Even-value move",
  upgrade: "Upgrade",
  "better-schools": "Better schools",
  "closer-family": "Closer to family",
  "coastal-lifestyle": "Coastal/lifestyle move"
};
