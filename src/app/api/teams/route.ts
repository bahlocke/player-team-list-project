import { NextResponse } from "next/server";
import data from "@/../teams.json";

export async function GET() {
  const teams = data;
console.log('teams>>>', teams);
  return NextResponse.json({
    data: teams
  })
}