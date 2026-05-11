import { NextResponse } from "next/server";
import data from "@/../players.json";

export async function GET() {
  const players = data;

  return NextResponse.json({
    data: players
  })
}