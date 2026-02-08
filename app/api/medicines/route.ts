import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [data] = await db.query("SELECT * FROM medicines");
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  await db.query("INSERT INTO medicines SET ?", body);
  return NextResponse.json({ message: "Medicine added" });
}