"use client";

import { useState } from "react";

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 5;

  const [form, setForm] = useState({
    supplier: "",
    medicine: "",
    qty: "",
    price: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // total otomatis
  const total = Number(form.qty) * Number(form.price || 0);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!form.supplier || !form.medicine || !form.qty || !form.price) {
      alert("Semua kolom wajib diisi!");
      return;
    }

    setPurchases([...purchases, { ...form, total }]);
    setForm({ supplier: "", medicine: "", qty: "", price: "" });
  };

  const handleDelete = (index: number) => {
    setPurchases(purchases.filter((_, i) => i !== index));
  };

  /* ===== SEARCH ===== */
  const filteredData = purchases.filter(
    (item) =>
      item.supplier.toLowerCase().includes(search.toLowerCase()) ||
      item.medicine.toLowerCase().includes(search.toLowerCase())
  );

  /* ===== PAGINATION ===== */
  const totalPage = Math.ceil(filteredData.length / perPage);
  const start = (page - 1) * perPage;
  const currentData = filteredData.slice(start, start + perPage);

  const grandTotal = filteredData.reduce((sum, i) => sum + i.total, 0);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Transaksi Pembelian</h1>

      {/* FORM */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-semibold mb-3">Input Pembelian</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            name="supplier"
            value={form.supplier}
            onChange={handleChange}
            placeholder="Nama Supplier"
            className="border p-2 rounded"
          />

          <input
            name="medicine"
            value={form.medicine}
            onChange={handleChange}
            placeholder="Nama Obat"
            className="border p-2 rounded"
          />

          <input
            name="qty"
            type="number"
            value={form.qty}
            onChange={handleChange}
            placeholder="Jumlah"
            className="border p-2 rounded"
          />

          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            placeholder="Harga Obat"
            className="border p-2 rounded"
          />

          <input
            value={total || ""}
            disabled
            placeholder="Total"
            className="border p-2 rounded bg-gray-100"
          />

          <button
            type="submit"
            className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Simpan Pembelian
          </button>
        </form>
      </div>

      {/* SEARCH */}
      <input
        placeholder="Cari supplier / obat..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        className="border p-2 mb-3 rounded w-full md:w-1/3"
      />

      {/* TABEL */}
      <div className="bg-white rounded shadow">
        <table className="w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-2">Supplier</th>
              <th className="p-2">Obat</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Harga</th>
              <th className="p-2">Total</th>
              <th className="p-2">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {currentData.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center p-4">
                  Data tidak ditemukan
                </td>
              </tr>
            )}

            {currentData.map((item, index) => (
              <tr key={index} className="border-t">
                <td className="p-2">{item.supplier}</td>
                <td className="p-2">{item.medicine}</td>
                <td className="p-2">{item.qty}</td>
                <td className="p-2">
                  Rp {Number(item.price).toLocaleString()}
                </td>
                <td className="p-2">
                  Rp {item.total.toLocaleString()}
                </td>
                <td className="p-2">
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

          {filteredData.length > 0 && (
            <tfoot>
              <tr className="bg-gray-100 font-bold">
                <td colSpan={4} className="p-2 text-right">
                  Grand Total
                </td>
                <td colSpan={2} className="p-2">
                  Rp {grandTotal.toLocaleString()}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between items-center mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>
          Page {page} of {totalPage || 1}
        </span>

        <button
          disabled={page === totalPage}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}