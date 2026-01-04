"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Trophy } from "lucide-react";

const muriRecords = [
  {
    image: "/muri/jamaah-terbanyak.png",
    title: "Jamaah Terbanyak",
    description:
      "Rekor MURI untuk keberangkatan jamaah umroh terbanyak dalam satu penerbangan.",
  },
  {
    image: "/muri/pandemi.png",
    title: "Umroh Masa Pandemi",
    description:
      "Rekor MURI sebagai penyelenggara umroh pertama pasca pandemi dengan protokol kesehatan terlengkap.",
  },
  {
    image: "/muri/talbiyah.png",
    title: "Talbiyah Serentak",
    description:
      "Rekor MURI untuk pembacaan talbiyah serentak oleh ribuan jamaah.",
  },
];

export default function MuriRecord() {
  return (
    <section id="muri" className="py-20 lg:py-28 bg-gradient-to-b from-sky-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full mb-4">
            <Trophy className="w-5 h-5" />
            <span className="font-semibold text-sm uppercase tracking-wider">
              Penghargaan
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Rekor MURI Kami
          </h2>
          <p className="text-lg text-slate-600">
            Samira Travel Yogyakarta bangga menjadi bagian dari sejarah dengan
            meraih berbagai Rekor MURI sebagai bukti komitmen kami dalam
            memberikan pelayanan terbaik untuk jamaah Indonesia.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {muriRecords.map((record, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              {/* Image Container - Full image display */}
              <div className="relative h-72 bg-slate-800">
                <Image
                  src={record.image}
                  alt={record.title}
                  fill
                  className="object-contain p-4"
                />
                
                {/* MURI Badge */}
                
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-xl text-slate-800 mb-3 group-hover:text-sky-500 transition-colors">
                  {record.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {record.description}
                </p>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-sky-400 to-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-2xl shadow-lg border border-slate-100">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-amber-500" />
            </div>
            <div className="text-left">
              <p className="font-bold text-slate-800">3x Pemegang Rekor MURI</p>
              <p className="text-sm text-slate-500">
                Bukti kepercayaan jamaah Indonesia
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
