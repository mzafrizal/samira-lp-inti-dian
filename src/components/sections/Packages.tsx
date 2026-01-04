"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Star, MapPin, Building2 } from "lucide-react";

const whatsappNumber = "6285803327020";

const packages = [
  {
    name: "Paket Safara",
    stars: 3,
    mekkah: {
      hotel: "Hotel Bintang 3",
      distance: "1 km",
      walkTime: "13 menit",
    },
    madinah: {
      hotel: "Hotel Bintang 3",
      distance: "500 m",
      walkTime: "10 menit",
    },
    priceFrom: "26.9",
    popular: false,
    color: "slate",
  },
  {
    name: "Paket Safawi",
    stars: 4,
    mekkah: {
      hotel: "Hotel Bintang 4",
      distance: "750 m",
      walkTime: "10 menit",
    },
    madinah: {
      hotel: "Hotel Bintang 4",
      distance: "300 m",
      walkTime: "5 menit",
    },
    priceFrom: "29.4",
    popular: true,
    color: "sky",
  },
  {
    name: "Paket Sukari",
    stars: 5,
    mekkah: {
      hotel: "Hotel Bintang 5",
      distance: "300 m",
      walkTime: "10 menit",
    },
    madinah: {
      hotel: "Hotel Bintang 4",
      distance: "150 m",
      walkTime: "5 menit",
    },
    priceFrom: "32.4",
    popular: false,
    color: "slate",
  },
  {
    name: "Paket Majol",
    stars: 5,
    mekkah: {
      hotel: "Zamzam Tower ⭐",
      distance: "Depan Pelataran Masjid",
      walkTime: "1 menit",
    },
    madinah: {
      hotel: "Hotel Bintang 5",
      distance: "Depan Pelataran Masjid Nabawi",
      walkTime: "1 menit",
    },
    priceFrom: "37.9",
    popular: false,
    premium: true,
    color: "amber",
  },
];

const renderStars = (count: number) => {
  return Array(count)
    .fill(0)
    .map((_, i) => (
      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
    ));
};

export default function Packages() {
  return (
    <section id="paket" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">
            Paket Umroh Samira
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Pilih Paket Sesuai Kebutuhan Anda
          </h2>
          <p className="text-lg text-slate-600">
            Berbagai pilihan paket umroh dengan akomodasi terbaik. Semua paket
            sudah termasuk tiket pesawat, visa, makan 3x sehari, dan bimbingan
            ibadah.
          </p>

          {/* Room Type Info */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <div className="bg-slate-100 px-4 py-2 rounded-full text-sm text-slate-600">
              <span className="font-semibold">Quad:</span> 4 orang/kamar
            </div>
            <div className="bg-slate-100 px-4 py-2 rounded-full text-sm text-slate-600">
              <span className="font-semibold">Triple:</span> 3 orang/kamar
            </div>
            <div className="bg-slate-100 px-4 py-2 rounded-full text-sm text-slate-600">
              <span className="font-semibold">Double:</span> 2 orang/kamar
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className={`h-full relative overflow-hidden hover:shadow-xl transition-shadow ${
                  pkg.popular
                    ? "border-sky-500 border-2 shadow-xl"
                    : pkg.premium
                    ? "border-amber-400 border-2 shadow-xl"
                    : "border-slate-200 shadow-sm"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0">
                    <Badge className="rounded-none rounded-bl-lg bg-sky-500 hover:bg-sky-500 text-white px-4 py-1">
                      <Star className="w-3 h-3 mr-1" />
                      Terpopuler
                    </Badge>
                  </div>
                )}
                {pkg.premium && (
                  <div className="absolute top-0 right-0">
                    <Badge className="rounded-none rounded-bl-lg bg-amber-500 hover:bg-amber-500 text-white px-4 py-1">
                      ✨ Premium
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-2">
                  <div className="flex items-center gap-1 mb-2">
                    {renderStars(pkg.stars)}
                  </div>
                  <h3 className="font-bold text-xl text-slate-800">
                    {pkg.name}
                  </h3>
                </CardHeader>

                <CardContent className="pt-4">
                  {/* Mekkah Info */}
                  <div className="mb-4 p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-4 h-4 text-sky-500" />
                      <span className="font-semibold text-sm text-slate-700">
                        Mekkah
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 font-medium">
                      {pkg.mekkah.hotel}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500">
                        {pkg.mekkah.distance} ({pkg.mekkah.walkTime})
                      </span>
                    </div>
                  </div>

                  {/* Madinah Info */}
                  <div className="mb-6 p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-4 h-4 text-green-500" />
                      <span className="font-semibold text-sm text-slate-700">
                        Madinah
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 font-medium">
                      {pkg.madinah.hotel}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500">
                        {pkg.madinah.distance} ({pkg.madinah.walkTime})
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6 text-center">
                    <p className="text-xs text-slate-500 mb-1">Mulai dari</p>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-sm text-slate-500">Rp</span>
                      <span className="text-3xl font-bold text-slate-800">
                        {pkg.priceFrom}
                      </span>
                      <span className="text-slate-500">Juta</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      *Harga Quad 9 Hari
                    </p>
                  </div>

                  <Button
                    asChild
                    className={`w-full gap-2 ${
                      pkg.popular
                        ? "bg-sky-500 hover:bg-sky-600 text-white"
                        : pkg.premium
                        ? "bg-amber-500 hover:bg-amber-600 text-white"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                    }`}
                  >
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        `Assalamualaikum, saya tertarik dengan ${pkg.name}. Mohon info lebih lanjut.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Phone className="w-4 h-4" />
                      Info Lengkap
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-slate-500 mt-8 text-sm"
        >
          * Harga dapat berubah sewaktu-waktu sesuai kebijakan maskapai dan
          hotel. Hubungi kami untuk info terbaru.
        </motion.p>
      </div>
    </section>
  );
}
