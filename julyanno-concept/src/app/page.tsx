import Cursor from "@/components/motion/Cursor";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ThemeShift from "@/components/motion/ThemeShift";
import MobileBar from "@/components/MobileBar";
import Nav from "@/components/Nav";
import Preloader from "@/components/Preloader";
import Beard from "@/components/sections/Beard";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Hours from "@/components/sections/Hours";
import Location from "@/components/sections/Location";
import Manifesto from "@/components/sections/Manifesto";
import Services from "@/components/sections/Services";
import Transformation from "@/components/sections/Transformation";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Experience />
        <Services />
        <Gallery />
        <Beard />
        <Transformation />
        <Hours />
        <Location />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
      <Cursor />
      <SmoothScroll />
      <ThemeShift />
    </>
  );
}
