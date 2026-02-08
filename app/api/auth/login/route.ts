import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import { createToken } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const [rows]: any = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  if (rows.length === 0) {
    return Response.json({ message: "User tidak ditemukan" }, { status: 401 });
  }

  const valid = await bcrypt.compare(password, rows[0].password);
  if (!valid) {
    return Response.json({ message: "Password salah" }, { status: 401 });
  }

  const token = createToken(rows[0]);

  return Response.json({ token });
}