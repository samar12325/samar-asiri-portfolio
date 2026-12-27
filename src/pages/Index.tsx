import { useRef } from "react";
import type { OpenStudy } from "@/data/certifications";
import Achievements from "@/components/Achievements";
import Insights from "@/components/Insights";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects, { type ProjectViewer } from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const viewer = useRef<ProjectViewer>(null);
  const openStudy: OpenStudy = (id, button) => viewer.current?.openStudy(id, button);
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navbar />
      <main>
        <Hero />
        <Achievements openStudy={openStudy} />
        <About />
        <Skills />
        <Experience />
        <Projects ref={viewer} />
        <Testimonials openStudy={openStudy} />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
