import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";

// Lazy load sections below the fold for better performance
const MuriRecord = dynamic(() => import("@/components/sections/MuriRecord"), {
  loading: () => <div className="py-20 bg-sky-50" />,
});
const Services = dynamic(() => import("@/components/sections/Services"), {
  loading: () => <div className="py-20 bg-white" />,
});
const Packages = dynamic(() => import("@/components/sections/Packages"), {
  loading: () => <div className="py-20 bg-white" />,
});
const PackageInfo = dynamic(() => import("@/components/sections/PackageInfo"), {
  loading: () => <div className="py-20 bg-white" />,
});
const Equipment = dynamic(() => import("@/components/sections/Equipment"), {
  loading: () => <div className="py-20 bg-sky-50" />,
});
const Booklet = dynamic(() => import("@/components/sections/Booklet"), {
  loading: () => <div className="py-20 bg-slate-50" />,
});
const Gallery = dynamic(() => import("@/components/sections/Gallery"), {
  loading: () => <div className="py-20 bg-slate-50" />,
});
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials"),
  {
    loading: () => <div className="py-20 bg-slate-50" />,
  }
);
const FAQ = dynamic(() => import("@/components/sections/FAQ"), {
  loading: () => <div className="py-20 bg-white" />,
});
const CTA = dynamic(() => import("@/components/sections/CTA"), {
  loading: () => <div className="py-20 bg-sky-600" />,
});

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MuriRecord />
      <Services />
      <Packages />
      <PackageInfo />
      <Equipment />
      <Booklet />
      <Gallery />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
