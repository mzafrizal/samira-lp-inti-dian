"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Gift, CheckCircle } from "lucide-react";

export default function Equipment() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-sky-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full mb-4">
            <Gift className="w-5 h-5" />
            <span className="font-semibold text-sm uppercase tracking-wider">
              Bonus Jamaah
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Perlengkapan Umroh
          </h2>
          <p className="text-lg text-slate-600">
            Bagi Jamaah yang sudah melakukan DP dan membayar Booking Seat akan
            mendapatkan perlengkapan Umroh dari Samira Travel.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Image */}
            <div className="relative w-full aspect-[16/10] bg-slate-100">
              <Image
                src="/perlengkapan/perlengkapan.png"
                alt="Perlengkapan Umroh Samira Travel"
                fill
                className="object-contain"
              />
            </div>

            {/* Info */}
            <div className="p-6 lg:p-8 bg-gradient-to-r from-sky-500 to-sky-600">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-white">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">DP Rp 1.500.000</span>
                </div>
                <span className="hidden sm:block">+</span>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Booking Seat Rp 10.000.000</span>
                </div>
                <span className="hidden sm:block">=</span>
                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                  <Gift className="w-5 h-5" />
                  <span className="font-bold">Perlengkapan Gratis!</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
