import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import LogoCloud from "@/components/sections/LogoCloud";
import About from "@/components/sections/About";
import Manifesto from "@/components/sections/Manifesto";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Services from "@/components/sections/Services";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import MotionProvider from "@/components/ui/MotionProvider";

export default function HomePage() {
  return (
    <MotionProvider>
      <Navbar />
      <Hero />
      <LogoCloud />
      <About />
      <Manifesto />
      <Projects />
      <Skills />
      <Experience />
      <Certifications />
      <Services />
      <FAQ />
      <Contact />
      <Footer />
    </MotionProvider>
  );
}
