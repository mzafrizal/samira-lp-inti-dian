"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Plane, ChevronDown } from "lucide-react";

const priceData = [
  {
    id: "A",
    route: "Jakarta - Jeddah",
    airline: "Saudia Airlines",
    duration: "9 Hari",
    prices: {
      safara: "27.976.000",
      safawi: "30.976.000",
      sukari: "33.976.000",
      majol: "38.976.000",
    },
  },
  {
    id: "B",
    route: "Jakarta - Jeddah",
    airline: "Lion Airlines",
    duration: "9 Hari",
    prices: {
      safara: "26.976.000",
      safawi: "29.476.000",
      sukari: "32.476.000",
      majol: "37.976.000",
    },
  },
  {
    id: "C",
    route: "Jakarta - Jeddah",
    airline: "Saudia Airlines",
    duration: "12 Hari",
    prices: {
      safara: "29.976.000",
      safawi: "32.976.000",
      sukari: "36.976.000",
      majol: "44.976.000",
    },
  },
  {
    id: "D",
    route: "Surabaya - Madinah",
    airline: "Lion Airlines",
    duration: "12 Hari",
    prices: {
      safara: "30.976.000",
      safawi: "33.776.000",
      sukari: "37.976.000",
      majol: "45.476.000",
    },
  },
  {
    id: "E",
    route: "Surabaya - Jeddah",
    airline: "Lion Airlines",
    duration: "16 Hari",
    prices: {
      safara: "32.476.000",
      safawi: "34.976.000",
      sukari: "38.976.000",
      majol: "47.476.000",
    },
  },
  {
    id: "F",
    route: "Batam - Jeddah",
    airline: "Malindo Airlines",
    duration: "13 Hari",
    prices: {
      safara: "29.976.000",
      safawi: "32.976.000",
      sukari: "36.976.000",
      majol: "44.476.000",
    },
  },
  {
    id: "G",
    route: "Pekanbaru - Jeddah",
    airline: "Malindo Airlines",
    duration: "13 Hari",
    prices: {
      safara: "29.476.000",
      safawi: "32.476.000",
      sukari: "36.476.000",
      majol: "44.476.000",
    },
  },
  {
    id: "H",
    route: "Medan - Madinah",
    airline: "Lion Airlines",
    duration: "12 Hari",
    prices: {
      safara: "29.476.000",
      safawi: "31.976.000",
      sukari: "35.976.000",
      majol: "43.276.000",
    },
  },
  {
    id: "I",
    route: "Makassar - Jeddah",
    airline: "Lion Airlines",
    duration: "12 Hari",
    prices: {
      safara: "30.976.000",
      safawi: "33.776.000",
      sukari: "37.976.000",
      majol: "45.476.000",
    },
  },
];

export default function PriceTable() {
  const [expandedRoute, setExpandedRoute] = useState<string | null>("A");

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">
            Daftar Harga
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Harga Paket Umroh Quad
          </h2>
          <p className="text-lg text-slate-600">
            Pilih rute keberangkatan yang paling dekat dengan lokasi Anda.
            Harga di bawah adalah untuk tipe kamar Quad (4 orang/kamar).
          </p>
        </motion.div>

        {/* Desktop Table */}
        <div className="hidden lg:block max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-sky-500 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Rute</th>
                  <th className="px-4 py-4 text-left font-semibold">Maskapai</th>
                  <th className="px-4 py-4 text-center font-semibold">Durasi</th>
                  <th className="px-4 py-4 text-right font-semibold">Safara ⭐⭐⭐</th>
                  <th className="px-4 py-4 text-right font-semibold">Safawi ⭐⭐⭐⭐</th>
                  <th className="px-4 py-4 text-right font-semibold">Sukari ⭐⭐⭐⭐⭐</th>
                  <th className="px-4 py-4 text-right font-semibold">Majol ⭐⭐⭐⭐⭐</th>
                </tr>
              </thead>
              <tbody>
                {priceData.map((item, index) => (
                  <tr
                    key={item.id}
                    className={`border-b border-slate-100 hover:bg-sky-50 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-slate-50"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Plane className="w-4 h-4 text-sky-500" />
                        <span className="font-medium text-slate-800">
                          {item.route}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-slate-600">{item.airline}</td>
                    <td className="px-4 py-4 text-center">
                      <span className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm font-medium">
                        {item.duration}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right font-semibold text-slate-700">
                      Rp {item.prices.safara}
                    </td>
                    <td className="px-4 py-4 text-right font-semibold text-slate-700">
                      Rp {item.prices.safawi}
                    </td>
                    <td className="px-4 py-4 text-right font-semibold text-slate-700">
                      Rp {item.prices.sukari}
                    </td>
                    <td className="px-4 py-4 text-right font-semibold text-amber-600">
                      Rp {item.prices.majol}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>

        {/* Mobile Accordion */}
        <div className="lg:hidden space-y-3">
          {priceData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedRoute(expandedRoute === item.id ? null : item.id)
                }
                className="w-full px-4 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                    <Plane className="w-5 h-5 text-sky-500" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-slate-800">{item.route}</p>
                    <p className="text-sm text-slate-500">
                      {item.airline} • {item.duration}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform ${
                    expandedRoute === item.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedRoute === item.id && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-100">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <p className="text-xs text-slate-500 mb-1">Safara ⭐⭐⭐</p>
                      <p className="font-bold text-slate-800">
                        Rp {item.prices.safara}
                      </p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <p className="text-xs text-slate-500 mb-1">Safawi ⭐⭐⭐⭐</p>
                      <p className="font-bold text-slate-800">
                        Rp {item.prices.safawi}
                      </p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <p className="text-xs text-slate-500 mb-1">Sukari ⭐⭐⭐⭐⭐</p>
                      <p className="font-bold text-slate-800">
                        Rp {item.prices.sukari}
                      </p>
                    </div>
                    <div className="bg-amber-50 p-3 rounded-lg">
                      <p className="text-xs text-amber-600 mb-1">Majol ⭐⭐⭐⭐⭐</p>
                      <p className="font-bold text-amber-600">
                        Rp {item.prices.majol}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
