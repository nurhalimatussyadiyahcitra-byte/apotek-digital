import { db } from "@/lib/db";

export async function POST(req: Request) {
  const { supplier_id, medicine_id, qty, price } = await req.json();

  if (!supplier_id || !medicine_id || !qty || !price) {
    return Response.json(
      { message: "Data tidak lengkap" },
      { status: 400 }
    );
  }

  const total = qty * price;

  try {
    // 1. SIMPAN PURCHASE
    const [purchase]: any = await db.query(
      "INSERT INTO purchases (supplier_id, date, total) VALUES (?, NOW(), ?)",
      [supplier_id, total]
    );

    const purchaseId = purchase.insertId;

    // 2. SIMPAN DETAIL
    await db.query(
      `INSERT INTO purchase_details 
       (purchase_id, medicine_id, qty, price)
       VALUES (?, ?, ?, ?)`,
      [purchaseId, medicine_id, qty, price]
    );

    // 3. UPDATE STOK OBAT (INI YANG PENTING 🔥)
    await db.query(
      "UPDATE medicines SET stock = stock + ? WHERE id = ?",
      [qty, medicine_id]
    );

    return Response.json({
      message: "Pembelian berhasil, stok obat bertambah",
    });
  } catch (error) {
    return Response.json(
      { message: "Gagal menyimpan pembelian" },
      { status: 500 }
    );
  }
}