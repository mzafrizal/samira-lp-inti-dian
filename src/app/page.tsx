import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import MuriRecord from "@/components/sections/MuriRecord";
import Services from "@/components/sections/Services";
import Packages from "@/components/sections/Packages";
import PriceTable from "@/components/sections/PriceTable";
import PackageInfo from "@/components/sections/PackageInfo";
import Equipment from "@/components/sections/Equipment";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MuriRecord />
      <Services />
      <Packages />
      {/* <PriceTable /> */}
      <PackageInfo />
      <Equipment />
      <Gallery />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
