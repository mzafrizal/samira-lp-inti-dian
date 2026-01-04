import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
  { href: "#tentang", label: "Tentang Kami" },
  { href: "#layanan", label: "Layanan" },
  { href: "#paket", label: "Paket Umroh" },
  { href: "#info", label: "Syarat & Info" },
  { href: "#galeri", label: "Galeri" },
  { href: "#faq", label: "FAQ" },
];

const whatsappNumber = "6285803327020";
const whatsappMessage = encodeURIComponent(
  "Assalamualaikum, saya ingin konsultasi paket umroh"
);
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/logo-navbar.svg"
                alt="Logo Samira Travel"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="font-bold text-xl">
                Samira Travel<span className="text-sky-400"> Yogyakarta</span>
              </span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md">
              Biro perjalanan umroh terpercaya dengan pengalaman lebih dari 10
              tahun melayani jamaah Indonesia. Berizin resmi Kemenag RI.
            </p>
            {/* sosial media
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Navigasi</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400">
                  Yogyakarta, Indonesia
                </span>
              </li>
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-400 hover:text-sky-400 transition-colors"
                >
                  <Phone className="w-5 h-5 text-sky-400" />
                  +62 812-3456-7890
                </a>
              </li>
             
            </ul>
          </div>
        </div>

        {/* <Separator className="my-2 bg-slate-800" /> */}

        {/* <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Samira Travel Yogyakarta. Hak Cipta Dilindungi.
          </p>
          <p className="text-slate-500 text-sm">
            Izin Resmi Kemenag RI No. D/XXX/2024
          </p>
        </div> */}
      </div>
    </footer>
  );
}
