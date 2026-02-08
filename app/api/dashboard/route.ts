import { db } from "@/lib/db";

export async function GET() {
  const [[totalObat]]: any = await db.query(
    "SELECT COUNT(*) as total FROM medicines"
  );

  const [[transaksi]]: any = await db.query(
    "SELECT COUNT(*) as total FROM sales WHERE DATE(date) = CURDATE()"
  );

  const [stokHabis]: any = await db.query(
    "SELECT COUNT(*) as total FROM medicines WHERE stock <= 5"
  );

  const [expired]: any = await db.query(
    "SELECT COUNT(*) as total FROM medicines WHERE expired_date <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)"
  );

  return Response.json({
    totalObat: totalObat.total,
    transaksiHariIni: transaksi.total,
    stokHampirHabis: stokHabis[0].total,
    expiredSoon: expired[0].total,
  });
}