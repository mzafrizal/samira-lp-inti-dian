"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Star, Shield, Users } from "lucide-react";

const whatsappNumber = "6285803327020";
const whatsappMessage = encodeURIComponent(
  "Assalamualaikum, saya ingin konsultasi paket umroh"
);
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

const trustIndicators = [
  { icon: Shield, label: "Berizin Resmi Kemenag" },
  { icon: Users, label: "10.000+ Jamaah" },
  { icon: Star, label: "Rating 4.9/5" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-sky-100" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-sky-300 rounded-full blur-3xl opacity-30" />
      
      {/* Islamic Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-5" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230EA5E9' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <Badge className="bg-sky-100 text-sky-700 hover:bg-sky-100 mb-6">
              ✨ Biro Perjalanan Umroh Terpercaya
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight mb-6">
              Wujudkan Impian{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-sky-700">
                Umroh Anda
              </span>{" "}
              Bersama Kami
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Perjalanan ibadah yang nyaman, aman, dan penuh berkah dengan
              bimbingan ustadz berpengalaman. Jadikan umroh pertama atau
              selanjutnya menjadi pengalaman tak terlupakan.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {trustIndicators.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm"
                >
                  <item.icon className="w-4 h-4 text-sky-500" />
                  <span className="text-sm font-medium text-slate-700">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-sky-500 hover:bg-sky-600 text-white gap-2 text-base px-8"
              >
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="w-5 h-5" />
                  Konsultasi Gratis
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-sky-500 text-sky-600 hover:bg-sky-50 text-base px-8"
              >
                <a href="#paket">Lihat Paket Umroh</a>
              </Button>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main Image Container */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-sky-600 rounded-3xl transform rotate-3" />
              <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center">
                <Image
                  src="/samira-hero/samira.png"
                  alt="Samira Travel Yogyakarta"
                  width={400}
                  height={400}
                  priority
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -left-8 top-1/4 bg-white rounded-xl shadow-lg p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">100% Aman</p>
                    <p className="text-sm text-slate-500">Berizin Resmi</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -right-8 bottom-1/4 bg-white rounded-xl shadow-lg p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                    <Star className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">4.9/5</p>
                    <p className="text-sm text-slate-500">Rating Jamaah</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
