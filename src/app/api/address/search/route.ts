import { NextResponse } from "next/server";
import { searchAddress } from "@/lib/domain/address";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const query = typeof body.query === "string" ? body.query : "";

  return NextResponse.json({
    addresses: await searchAddress(query)
  });
}
