import { NextResponse } from "next/server";
import { generateMockReport } from "@/lib/report";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  return NextResponse.json(generateMockReport(body));
}
