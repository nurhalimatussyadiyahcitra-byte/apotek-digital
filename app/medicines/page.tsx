"use client";
import { useEffect, useState } from "react";

export default function MedicinesPage() {
  const [meds, setMeds] = useState<any[]>([]);
  const [name, setName] = useState("");

  function load() {
    fetch("/api/medicines")
      .then(r=>r.json())
      .then(setMeds);
  }

  useEffect(load, []);

  async function add() {
    await fetch("/api/medicines", {
      method: "POST",
      body: JSON.stringify({
        name,
        stock: 0,
        price: 0,
        category: "Unit"
      })
    });
    setName("");
    load();
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Data Obat</h1>

      <div className="flex gap-2 mb-3">
        <input
          className="border p-2"
          placeholder="Nama Obat"
          value={name}
          onChange={e=>setName(e.target.value)}
        />
        <button onClick={add} className="bg-red-800 text-white px-4">
          Tambah
        </button>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Nama</th>
            <th className="border p-2">Kategori</th>
            <th className="border p-2">Stok</th>
            <th className="border p-2">Harga</th>
          </tr>
        </thead>
        <tbody>
          {meds.map(m=>(
            <tr key={m.id}>
              <td className="border p-2">{m.name}</td>
              <td className="border p-2">{m.category}</td>
              <td className="border p-2">{m.stock}</td>
              <td className="border p-2">{m.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}