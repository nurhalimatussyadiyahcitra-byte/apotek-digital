"use client";

import { useEffect, useState } from "react";
import {
  Pill,
  ShoppingCart,
  Truck,
  ClipboardList,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState({
    totalObat: 0,
    transaksiHariIni: 0,
    stokHampirHabis: 0,
    expiredSoon: 0,
  });

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <div className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Dashboard Apotek Digital</h1>
        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-500 px-3 py-1 rounded"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-6">
        {/* STATISTIK */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card
            title="Total Obat"
            value={data.totalObat}
            icon={<Pill />}
            color="bg-green-500"
          />
          <Card
            title="Transaksi Hari Ini"
            value={data.transaksiHariIni}
            icon={<ShoppingCart />}
            color="bg-blue-500"
          />
          <Card
            title="Stok Hampir Habis"
            value={data.stokHampirHabis}
            icon={<ClipboardList />}
            color="bg-yellow-500"
          />
          <Card
            title="Mendekati Expired"
            value={data.expiredSoon}
            icon={<Truck />}
            color="bg-red-500"
          />
        </div>

        {/* MENU */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MenuButton
            title="Data Obat"
            icon={<Pill size={32} />}
            onClick={() => router.push("/medicines")}
          />
          <MenuButton
            title="Data Supplier"
            icon={<Truck size={32} />}
            onClick={() => router.push("/suppliers")}
          />
          <MenuButton
            title="Transaksi Pembelian"
            icon={<ClipboardList size={32} />}
            onClick={() => router.push("/purchases")}
          />
          <MenuButton
            title="Transaksi Penjualan"
            icon={<ShoppingCart size={32} />}
            onClick={() => router.push("/sales")}
          />
        </div>
      </div>
    </div>
  );
}

/* ===== COMPONENT ===== */

function Card({ title, value, icon, color }: any) {
  return (
    <div className={`p-4 rounded text-white ${color}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm">{title}</p>
          <h2 className="text-2xl font-bold">{value}</h2>
        </div>
        <div>{icon}</div>
      </div>
    </div>
  );
}

function MenuButton({ title, icon, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="bg-white p-6 rounded shadow hover:bg-blue-50 flex items-center gap-4"
    >
      <div className="text-blue-600">{icon}</div>
      <h3 className="text-lg font-semibold">{title}</h3>
    </button>
  );
}