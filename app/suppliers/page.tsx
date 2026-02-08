"use client";

import { useState } from "react";

export default function SupplierPage() {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [form, setForm] = useState({
    supplier: "",
    medicine: "",
    qty: "",
    price: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    // VALIDASI WAJIB DIISI
    if (!form.supplier || !form.medicine || !form.qty || !form.price) {
      alert("Semua kolom wajib diisi!");
      return;
    }

    setSuppliers([...suppliers, form]);
    setForm({ supplier: "", medicine: "", qty: "", price: "" });
  };

  const handleDelete = (index: number) => {
    const data = suppliers.filter((_, i) => i !== index);
    setSuppliers(data);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Data Supplier</h1>

      {/* FORM INPUT */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="font-semibold mb-3">Tambah Supplier</h2>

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
            placeholder="Jumlah Obat"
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

          <button
            type="submit"
            className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Simpan
          </button>
        </form>
      </div>

      {/* TABEL DATA */}
      <div className="bg-white rounded shadow">
        <table className="w-full border-collapse">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-2">Supplier</th>
              <th className="p-2">Nama Obat</th>
              <th className="p-2">Jumlah</th>
              <th className="p-2">Harga</th>
              <th className="p-2">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {suppliers.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-4">
                  Data belum ada
                </td>
              </tr>
            )}

            {suppliers.map((item, index) => (
              <tr key={index} className="border-t">
                <td className="p-2">{item.supplier}</td>
                <td className="p-2">{item.medicine}</td>
                <td className="p-2">{item.qty}</td>
                <td className="p-2">
                  Rp {Number(item.price).toLocaleString()}
                </td>
                <td className="p-2">
                  <button className="bg-yellow-500 text-white px-2 py-1 rounded mr-2">
                    Edit
                  </button>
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
        </table>
      </div>
    </div>
  );
}