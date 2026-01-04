"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Camera } from "lucide-react";

const galleryImages = [
  { src: "/galeri/1.webp", alt: "Dokumentasi Umroh 1" },
  { src: "/galeri/2.webp", alt: "Dokumentasi Umroh 2" },
  { src: "/galeri/3.webp", alt: "Dokumentasi Umroh 3" },
  { src: "/galeri/4.webp", alt: "Dokumentasi Umroh 4" },
  { src: "/galeri/5.webp", alt: "Dokumentasi Umroh 5" },
  { src: "/galeri/6.webp", alt: "Dokumentasi Umroh 6" },
  { src: "/galeri/7.webp", alt: "Dokumentasi Umroh 7" },
  { src: "/galeri/8.webp", alt: "Dokumentasi Umroh 8" },
];

export default function Gallery() {
  return (
    <section id="galeri" className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full mb-4">
            <Camera className="w-5 h-5" />
            <span className="font-semibold text-sm uppercase tracking-wider">
              Dokumentasi
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Galeri Kegiatan
          </h2>
          <p className="text-lg text-slate-600">
            Momen-momen berharga perjalanan ibadah jamaah Samira Travel ke Tanah Suci.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
