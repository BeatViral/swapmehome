import { baseListings } from "@/lib/mock-data";
import { generateMockReport } from "@/lib/report";
import { HomeInput } from "@/lib/types";

export type ListingSearchInput = Partial<HomeInput> & {
  minPrice?: number;
  maxPrice?: number;
};

export async function searchListings(input: ListingSearchInput) {
  const report = generateMockReport(input);
  const min = input.minPrice ?? 0;
  const max = input.maxPrice ?? Number.MAX_SAFE_INTEGER;

  return report.listings.filter((listing) => listing.priceEstimate >= min && listing.priceEstimate <= max);
}

export async function getListingDetails(id: string) {
  const report = generateMockReport();
  return report.listings.find((listing) => listing.id === id) ?? report.listings[0];
}

export async function getRawMockListings() {
  return baseListings;
}
