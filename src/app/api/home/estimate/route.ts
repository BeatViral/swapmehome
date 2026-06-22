import { NextResponse } from "next/server";
import { getPropertyPriceEstimate } from "@/lib/domain/priceEstimate";
import { normalizeInput } from "@/lib/report";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const input = normalizeInput(body);
  const estimate = await getPropertyPriceEstimate(input);

  return NextResponse.json(estimate);
}
