import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import layers from "@/assets/project-layers.webp";
import samarCv from "@/assets/samar-amer-asiri-resume.pdf";
import { heroContent } from "@/data/hero";
import { useLanguage } from "@/lib/language";
import "./hero.css";

export default function Hero() {
  const { language } = useLanguage();
  const t = heroContent[language];

  return (
    <section id="hero" aria-labelledby="hero-name" className="portfolio-hero">
      <div className="hero-layout">
        <div className="hero-intro">
          <p className="hero-greeting">{t.greeting}</p>
          <h1 id="hero-name">{t.name}</h1>
          <p className="hero-role">
            <span>{t.role[0]}</span>
            <span aria-hidden className="hero-divider"> | </span>
            <span>{t.role[1]}</span>
          </p>
          <p className="hero-description">{t.description}</p>
          <div className="hero-actions">
            <a href="#projects">
              {t.projects}<ArrowDown aria-hidden size={17} />
            </a>
            <a href={samarCv} download="Samar-Amer-Asiri-CV.pdf">
              {t.resume}<Download aria-hidden size={17} />
            </a>
          </div>
          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/samaramerasiri" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noreferrer">
              <Linkedin aria-hidden size={19} />
            </a>
            <a href="#contact" aria-label={t.contact} title={t.contact}>
              <Mail aria-hidden size={20} />
            </a>
            <a href="https://github.com/samar12325" aria-label="GitHub" title="GitHub" target="_blank" rel="noreferrer">
              <Github aria-hidden size={20} />
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-sculpture">
            <img src={layers} width={1402} height={1122} alt={t.illustration} />
          </div>
        </div>
      </div>
    </section>
  );
}
