import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { user_id, total, items } = await req.json();

  const [res]: any = await db.query(
    "INSERT INTO sales VALUES (NULL, ?, NOW(), ?)",
    [user_id, total]
  );

  for (const item of items) {
    await db.query(
      "INSERT INTO sale_details VALUES (NULL, ?, ?, ?, ?)",
      [res.insertId, item.medicine_id, item.qty, item.price]
    );

    await db.query(
      "UPDATE medicines SET stock = stock - ? WHERE id=?",
      [item.qty, item.medicine_id]
    );
  }

  return NextResponse.json({ message: "Sale saved" });
}