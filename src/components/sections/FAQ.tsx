"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const whatsappNumber = "6285803327020";
const whatsappMessage = encodeURIComponent(
  "Assalamualaikum, saya ingin bertanya tentang paket umroh"
);
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

const faqs = [
  {
    question: "Apakah Samira Travel memiliki izin resmi?",
    answer:
      "Ya, Samira Travel memiliki izin resmi dari Kementerian Agama RI sebagai Penyelenggara Perjalanan Ibadah Umrah (PPIU) dan Haji Khusus (PIHK).",
  },
  {
    question: "Apakah ada bimbingan manasik sebelum keberangkatan?",
    answer:
      "Tentu. Samira Travel selalu mengadakan manasik Umrah dan Haji sebelum keberangkatan. Bimbingan ini dipandu oleh pembimbing ibadah berpengalaman untuk memastikan jamaah memahami tata cara dan makna ibadah dengan benar.",
  },
  {
    question: "Apakah ada pendamping selama perjalanan?",
    answer:
      "Ya, setiap keberangkatan didampingi oleh tim pembimbing ibadah dan tour leader profesional yang siap membantu jamaah sejak keberangkatan hingga kembali ke Tanah Air.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3 mb-6">
            Pertanyaan yang Sering Ditanyakan
          </h2>
          <p className="text-lg text-slate-600">
            Temukan jawaban untuk pertanyaan umum seputar layanan umroh kami.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-slate-800 hover:text-sky-500 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-3xl mx-auto mt-12 text-center"
        >
          <div className="bg-sky-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              Belum menemukan jawaban yang Anda cari?
            </h3>
            <p className="text-slate-600 mb-6">
              Kami siap membantu Anda dengan sepenuh hati 🤍
            </p>
            <Button
              asChild
              size="lg"
              className="bg-sky-500 hover:bg-sky-600 text-white gap-2"
            >
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="w-5 h-5" />
                Hubungi Kami
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
