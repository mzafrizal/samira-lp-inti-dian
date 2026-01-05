"use client";

import { motion } from "framer-motion";
import { Shield, Award, Clock, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Berizin Resmi",
    description:
      "Terdaftar resmi di Kementerian Agama RI. PPIU 16092100475620005 / PIHK 160922100475620002 ",
  },
  {
    icon: Award,
    title: "Pengalaman 10+ Tahun",
    description:
      "Dipercaya ribuan jamaah Indonesia dengan layanan terbaik sejak 2014.",
  },
  {
    icon: Clock,
    title: "Pelayanan Baik",
    description:
      "Tim kami siap membantu Anda kapanpun dengan respons cepat dan profesional.",
  },
  {
    icon: HeartHandshake,
    title: "Bimbingan Ustadz",
    description:
      "Didampingi ustadz berpengalaman untuk ibadah yang khusyuk dan bermakna.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">
            Tentang Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Dipercaya Ribuan Jamaah Indonesia
          </h2>
          <p className="text-lg text-slate-600">
            Samira Travel Yogyakarta hadir sebagai mitra perjalanan ibadah Anda dengan
            komitmen memberikan layanan terbaik, transparan, dan amanah.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-slate-50 hover:bg-sky-50 transition-colors group"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:shadow-md transition-shadow">
                <feature.icon className="w-8 h-8 text-sky-500" />
              </div>
              <h3 className="font-semibold text-lg text-slate-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { value: "10+", label: "Tahun Pengalaman" },
            { value: "10.000+", label: "Jamaah Terlayani" },
            { value: "50+", label: "Keberangkatan/Tahun" },
            { value: "4.9", label: "Rating Kepuasan" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl lg:text-5xl font-bold text-sky-500 mb-2">
                {stat.value}
              </p>
              <p className="text-slate-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
