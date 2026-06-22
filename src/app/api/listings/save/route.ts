import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  return NextResponse.json({
    id: body.id ?? body.domainListingId ?? "saved-listing-demo",
    saved: true,
    mockPersistence: true
  });
}
