"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Plane,
  Hotel,
  UtensilsCrossed,
  Bus,
  BookOpen,
  Stethoscope,
  Camera,
  Gift,
} from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Tiket Pesawat PP",
    description: "Penerbangan langsung dengan maskapai terpercaya",
  },
  {
    icon: Hotel,
    title: "Hotel Bintang 4-5",
    description: "Akomodasi nyaman dekat Masjidil Haram & Nabawi",
  },
  {
    icon: UtensilsCrossed,
    title: "Makan 3x Sehari",
    description: "Menu halal dan bergizi khas Indonesia",
  },
  {
    icon: Bus,
    title: "Transportasi AC",
    description: "Bus eksekutif full AC untuk seluruh perjalanan",
  },
  {
    icon: BookOpen,
    title: "Manasik Umroh",
    description: "Bimbingan lengkap sebelum keberangkatan",
  },
  {
    icon: Stethoscope,
    title: "Asuransi & Kesehatan",
    description: "Perlindungan kesehatan selama perjalanan",
  },
  {
    icon: Camera,
    title: "Dokumentasi",
    description: "Foto dan video kenangan perjalanan ibadah",
  },
  {
    icon: Gift,
    title: "Perlengkapan Umroh",
    description: "Koper, travel bag, dan perlengkapan ibadah",
  },
];

export default function Services() {
  return (
    <section id="layanan" className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">
            Layanan Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Fasilitas Lengkap untuk Kenyamanan Anda
          </h2>
          <p className="text-lg text-slate-600">
            Kami menyediakan berbagai fasilitas terbaik untuk memastikan
            perjalanan ibadah Anda berjalan lancar dan nyaman.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="h-full border-0 shadow-sm hover:shadow-md transition-shadow bg-white">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-sky-500" />
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
