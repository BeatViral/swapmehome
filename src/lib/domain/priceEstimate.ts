import { createHomeEstimate } from "@/lib/calculations";
import { HomeInput } from "@/lib/types";

export async function getPropertyPriceEstimate(input: Partial<HomeInput>) {
  return createHomeEstimate(input);
}
