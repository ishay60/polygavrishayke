import { NextResponse } from "next/server";
import { tickAll } from "@/lib/store";

export async function GET() {
  return NextResponse.json(tickAll());
}
