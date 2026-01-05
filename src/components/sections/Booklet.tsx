"use client";

import { motion } from "framer-motion";
import { FileText, Download, BookOpen, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const pdfUrl = "/booklet/NEW-PRODUCT-KNOWLEDGE-SAMIRA-TRAVEL.pdf";

const features = [
  "Informasi lengkap paket umroh",
  "Detail fasilitas & akomodasi hotel",
  "Jadwal keberangkatan terbaru",
  "Rincian harga dan syarat pendaftaran",
];

export default function Booklet() {
  return (
    <section id="booklet" className="py-20 lg:py-28 bg-gradient-to-br from-sky-500 to-sky-600">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Left - Info */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full mb-6 w-fit">
                  <BookOpen className="w-4 h-4" />
                  <span className="font-semibold text-sm">E-Booklet Gratis</span>
                </div>

                <h2 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-4">
                  Product Knowledge Samira Travel
                </h2>

                <p className="text-slate-600 mb-6 leading-relaxed">
                  Unduh e-booklet lengkap kami untuk mengetahui lebih detail
                  tentang paket umroh dan informasi penting lainnya.
                </p>

                <ul className="space-y-3 mb-8">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-slate-600">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  className="bg-sky-500 hover:bg-sky-600 text-white gap-2 w-fit"
                >
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    <Download className="w-5 h-5" />
                    Download E-Booklet (PDF)
                  </a>
                </Button>
              </div>

              {/* Right - Illustration */}
              <div className="bg-gradient-to-br from-sky-50 to-sky-100 p-8 lg:p-12 flex items-center justify-center">
                <div className="relative">
                  {/* PDF Icon */}
                  <div className="w-48 h-64 bg-white rounded-xl shadow-xl flex flex-col items-center justify-center border-t-8 border-red-500">
                    <FileText className="w-16 h-16 text-red-500 mb-4" />
                    <span className="text-red-500 font-bold text-lg">PDF</span>
                    <span className="text-slate-400 text-sm mt-2">E-Booklet</span>
                  </div>

                  {/* Floating Badge */}
                  <div className="absolute -top-4 -right-4 bg-amber-400 text-amber-900 px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-bounce">
                    GRATIS!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
