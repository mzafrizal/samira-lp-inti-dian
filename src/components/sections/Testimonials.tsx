"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Hj. Siti Aminah",
    location: "Jakarta",
    rating: 5,
    text: "Alhamdulillah perjalanan umroh bersama Samira Travel Yogyakarta sangat nyaman dan lancar. Ustadz pembimbing sangat sabar dan ilmunya luas. Insya Allah akan berangkat lagi bersama keluarga.",
    date: "Desember 2024",
  },
  {
    name: "H. Ahmad Fadli",
    location: "Bandung",
    rating: 5,
    text: "Pelayanan sangat memuaskan dari awal pendaftaran sampai pulang ke tanah air. Hotel dekat dengan Masjidil Haram, makanan enak, dan tim sangat responsif.",
    date: "November 2024",
  },
  {
    name: "Ibu Nurhasanah",
    location: "Surabaya",
    rating: 5,
    text: "Ini umroh kedua kami bersama Samira Travel Yogyakarta. Tidak pernah mengecewakan! Semua fasilitas sesuai yang dijanjikan. Jazakumullah khairan kepada seluruh tim.",
    date: "Oktober 2024",
  },
  {
    name: "Bpk. Ridwan Kamil",
    location: "Semarang",
    rating: 5,
    text: "Berangkat bersama orang tua yang sudah lanjut usia, penanganannya sangat baik. Ada pendampingan khusus dan pelayanan kesehatan standby. Sangat recommended!",
    date: "September 2024",
  },
  {
    name: "Hj. Fatimah Zahra",
    location: "Yogyakarta",
    rating: 5,
    text: "Manasik umroh sebelum keberangkatan sangat membantu. Jadi saat di tanah suci, kami sudah paham tata cara ibadahnya. Terima kasih Samira Travel Yogyakarta!",
    date: "Agustus 2024",
  },
  {
    name: "H. Muhammad Yusuf",
    location: "Medan",
    rating: 5,
    text: "Harga transparan, tidak ada biaya tambahan yang mengejutkan. Semua sudah termasuk dalam paket. Tim admin juga sangat ramah dan informatif.",
    date: "Juli 2024",
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">
            Testimoni
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Apa Kata Jamaah Kami?
          </h2>
          <p className="text-lg text-slate-600">
            Kepuasan jamaah adalah prioritas utama kami. Berikut pengalaman
            mereka yang telah mempercayakan perjalanan ibadahnya kepada
            Samira Travel Yogyakarta.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="h-full border-0 shadow-sm hover:shadow-md transition-shadow bg-white">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-sky-200 mb-4" />
                  
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  <p className="text-slate-600 mb-6 leading-relaxed">
                    &quot;{testimonial.text}&quot;
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {testimonial.location} • {testimonial.date}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
