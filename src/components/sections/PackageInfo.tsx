"use client";

import { motion } from "framer-motion";
import {
  Check,
  X,
  FileText,
  AlertCircle,
  Plane,
  Hotel,
  UtensilsCrossed,
  Bus,
  ShieldCheck,
  Droplets,
  Briefcase,
  User,
} from "lucide-react";

const included = [
  { icon: Plane, text: "Tiket Pesawat Internasional PP" },
  { icon: Hotel, text: "Akomodasi Hotel sesuai program" },
  { icon: Bus, text: "Transportasi Bus Eksklusif + Toilet untuk Ziarah Tours dan Transfer di Saudi" },
  { icon: UtensilsCrossed, text: "Makan Minum 3x sehari (fullboard) selama di Saudi Arabia" },
  { icon: UtensilsCrossed, text: "Welcome Food keberangkatan, kepulangan & snack setiap ziarah" },
  { icon: User, text: "Muthowif / Pembimbing ibadah berbahasa Indonesia" },
  { icon: Droplets, text: "Air Zam-Zam 5 liter (sesuai ketentuan Saudi Arabia)" },
  { icon: Briefcase, text: "Bagasi 23 kg x 2" },
  { icon: User, text: "Tour Leader bersertifikat BNSP" },
  { icon: FileText, text: "Visa Umroh" },
  { icon: ShieldCheck, text: "Asuransi Perjalanan" },
  { icon: FileText, text: "Manasik Umroh" },
];

const notIncluded = [
  "Biaya pembuatan Paspor Rp 1.000.000,-",
  "Handling & perlengkapan umroh Rp 1.500.000,-",
  "Tiket Pesawat domestik ke Jakarta PP (jika diperlukan)",
  "Biaya Vaksin Meningitis Rp 400.000,-",
  "Kelebihan bagasi sesuai ketentuan penerbangan",
  "Tour/makan/minum tambahan diluar program",
  "Telepon, Pay TV, Mini Bar dan fasilitas layanan pribadi di Hotel",
  "Biaya yang bersifat pribadi diluar kebutuhan program",
  "Biaya tambahan dari Pemerintah KSA untuk penerbitan Visa (jika ada)",
  "Biaya surat kesehatan baru sebagai syarat Visa (jika ada)",
];

const requirements = [
  "Paspor dengan minimal 2 kata, masih berlaku minimal 8 bulan sebelum keberangkatan",
  "Fotokopi KTP dan Kartu Keluarga",
  "DP Rp 1.500.000 (Non-Refundable)",
  "Booking Seat Rp 10.000.000",
  "Dokumen dan pelunasan 1,5 bulan sebelum keberangkatan",
  "Pas Foto berwarna latar putih, posisi muka 80% (wanita berjilbab tidak memakai warna putih)",
  "Pas Foto ukuran 3x4 = 2 lembar + softcopy foto",
  "Fotokopi Sertifikat Vaksin COVID-19 (dosis 1 dan 2)",
  "Vaksin Meningitis",
];

export default function PackageInfo() {
  return (
    <section id="info" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">
            Informasi Lengkap
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Detail Fasilitas & Persyaratan
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Included */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-green-50 rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">
                Harga Sudah Termasuk
              </h3>
            </div>
            <ul className="space-y-3">
              {included.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <item.icon className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Not Included */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-red-50 rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                <X className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">
                Harga Belum Termasuk
              </h3>
            </div>
            <ul className="space-y-3">
              {notIncluded.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 max-w-4xl mx-auto"
        >
          <div className="bg-sky-50 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">
                Persyaratan Dokumen
              </h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {requirements.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white p-4 rounded-xl"
                >
                  <div className="w-6 h-6 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-sky-600">
                      {index + 1}
                    </span>
                  </div>
                  <span className="text-slate-700 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* Important Notice */}
            <div className="mt-6 p-4 bg-amber-100 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                <strong>Penting:</strong> DP sebesar Rp 1.500.000 bersifat
                non-refundable. Pastikan dokumen dan pelunasan sudah lengkap
                minimal 1,5 bulan sebelum tanggal keberangkatan.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
