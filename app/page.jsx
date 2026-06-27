import Loader from "@/components/effects/Loader";
import ScrollProgress from "@/components/effects/ScrollProgress";
import ScrollTop from "@/components/effects/ScrollTop";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";
import Background from "@/components/layout/Background";
import MouseGlow from "@/components/effects/MouseGlow";
import Cursor from "@/components/effects/Cursor";

export default function Home() {
  return (
    <Loader>
      <Background />

      <Cursor />

      <MouseGlow />

      <ScrollProgress />

      <Navbar />

      <main className="flex flex-col">
        <Hero />

        <About />

        <Skills />

        <Projects />

        <Experience />

        <Certificates />

        <Contact />
      </main>

      <Footer />

      <ScrollTop />
    </Loader>
  );
}
