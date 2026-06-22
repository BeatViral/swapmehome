import { HomeInput, ListingMatch, MoveGoal, SuburbComparison } from "@/lib/types";

export const defaultInput: HomeInput = {
  address: "12 Example Street, Goonellabah NSW",
  mortgageOwing: 520000,
  moveGoal: "cash-out",
  targetSuburbs: ["Wollongbar", "Alstonville", "Ballina Heights", "East Ballina"],
  bedrooms: 3,
  lifestylePriorities: ["Lower debt", "Quieter streets", "More family space"]
};

export const goalOptions: { value: MoveGoal; label: string }[] = [
  { value: "cash-out", label: "Cash out" },
  { value: "safer-suburb", label: "Move to safer suburb" },
  { value: "lower-mortgage", label: "Lower my mortgage" },
  { value: "even-value", label: "Even-value move" },
  { value: "upgrade", label: "Upgrade" },
  { value: "better-schools", label: "Better schools" },
  { value: "closer-family", label: "Closer to family" },
  { value: "coastal-lifestyle", label: "Coastal/lifestyle move" }
];

export const baseListings: Omit<
  ListingMatch,
  "moveType" | "cashOutEstimate" | "extraNeededEstimate" | "confidence" | "reasonSummary" | "warningSummary"
>[] = [
  {
    id: "wollongbar-cash-out",
    address: "18 Rainforest Drive",
    suburb: "Wollongbar",
    state: "NSW",
    postcode: "2477",
    priceDisplay: "$740,000 guide",
    priceEstimate: 740000,
    bedrooms: 4,
    bathrooms: 2,
    parking: 2,
    propertyType: "House",
    landSize: 640,
    listingUrl: "/listing/wollongbar-cash-out",
    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    matchScore: 91,
    highlights: ["Lower price band", "Four bedrooms", "Family-sized block", "Village lifestyle"]
  },
  {
    id: "alstonville-even",
    address: "7 Fig Tree Circuit",
    suburb: "Alstonville",
    state: "NSW",
    postcode: "2477",
    priceDisplay: "$890,000",
    priceEstimate: 890000,
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    propertyType: "House",
    landSize: 520,
    listingUrl: "/listing/alstonville-even",
    imageUrl: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80",
    matchScore: 88,
    highlights: ["Near-even value", "Established suburb", "Low-maintenance land", "Strong amenities"]
  },
  {
    id: "ballina-heights-safer",
    address: "24 Elevation Street",
    suburb: "Ballina Heights",
    state: "NSW",
    postcode: "2478",
    priceDisplay: "$980,000 guide",
    priceEstimate: 980000,
    bedrooms: 4,
    bathrooms: 2,
    parking: 2,
    propertyType: "House",
    landSize: 585,
    listingUrl: "/listing/ballina-heights-safer",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    matchScore: 84,
    highlights: ["Newer estate", "Family floor plan", "Coastal access", "Lifestyle fit"]
  },
  {
    id: "east-ballina-upgrade",
    address: "11 Shelly Coast Road",
    suburb: "East Ballina",
    state: "NSW",
    postcode: "2478",
    priceDisplay: "$1,150,000",
    priceEstimate: 1150000,
    bedrooms: 4,
    bathrooms: 2,
    parking: 2,
    propertyType: "House",
    landSize: 455,
    listingUrl: "/listing/east-ballina-upgrade",
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    matchScore: 76,
    highlights: ["Coastal upgrade", "Four bedrooms", "Lifestyle location", "Higher price band"]
  },
  {
    id: "lennox-stretch",
    address: "3 Headland View",
    suburb: "Lennox Head",
    state: "NSW",
    postcode: "2478",
    priceDisplay: "$1,330,000 guide",
    priceEstimate: 1330000,
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    propertyType: "House",
    landSize: 410,
    listingUrl: "/listing/lennox-stretch",
    imageUrl: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80",
    matchScore: 62,
    highlights: ["Premium suburb", "Large layout", "Coastal lifestyle", "Stretch budget"]
  }
];

export const suburbComparisons: SuburbComparison[] = [
  {
    suburb: "Wollongbar",
    medianPrice: 760000,
    safetyLifestyleFit: 86,
    schoolFit: 78,
    commuteLifestyleNote: "Quiet village feel with good hinterland access.",
    priceFit: 92,
    overallFit: 89
  },
  {
    suburb: "Alstonville",
    medianPrice: 880000,
    safetyLifestyleFit: 91,
    schoolFit: 86,
    commuteLifestyleNote: "Established family suburb with strong local services.",
    priceFit: 88,
    overallFit: 88
  },
  {
    suburb: "Ballina Heights",
    medianPrice: 970000,
    safetyLifestyleFit: 88,
    schoolFit: 82,
    commuteLifestyleNote: "Modern estates, coastal access, and a higher price floor.",
    priceFit: 76,
    overallFit: 84
  },
  {
    suburb: "East Ballina",
    medianPrice: 1150000,
    safetyLifestyleFit: 93,
    schoolFit: 84,
    commuteLifestyleNote: "Coastal lifestyle premium with stronger upgrade pressure.",
    priceFit: 62,
    overallFit: 76
  }
];
