import { NextRequest, NextResponse } from "next/server";
import { getAll, createMarket } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getAll());
}

export async function POST(req: NextRequest) {
  const { question, category } = await req.json();
  if (!question || question.trim().length < 5) {
    return NextResponse.json({ error: "Question too short" }, { status: 400 });
  }
  const market = createMarket(question.trim(), category || "Random");
  return NextResponse.json(market, { status: 201 });
}
