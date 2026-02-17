import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    revenue: 12450,
    users: 1240,
    growth: 18,
  });
}