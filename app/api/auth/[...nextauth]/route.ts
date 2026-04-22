import { NextResponse } from "next/server";

// Placeholder — use NextAuth or a custom JWT solution in production
export async function GET() {
  return NextResponse.json({ status: "auth endpoint" });
}

export async function POST() {
  return NextResponse.json({ status: "auth endpoint" });
}
