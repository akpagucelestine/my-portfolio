import About from "@/component/About";
import Hero from "@/component/Hero";
import Navbar from "@/component/Navbar";
import Skills from "@/component/Skills";
import Image from "next/image";
import Services from "../component/Services";
import Projects from "@/component/Projects";
import Showreel from "@/component/Showreel";
import Contact from "@/component/Contact";
import Footer from "@/component/Footer";


export default function Home() {
  return (
    <>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Showreel />
      <Contact />
      <Footer />

    </>

  );
}
