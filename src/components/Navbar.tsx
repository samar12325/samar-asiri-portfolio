import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import "./hero.css";
import { useLanguage } from "@/lib/language";

const navLabels = {
  ar: [
    { href: "#hero", label: "الرئيسية" },
    { href: "#about", label: "عني" },
    { href: "#skills", label: "المهارات" },
    { href: "#experience", label: "الخبرات" },
    { href: "#projects", label: "المشاريع" },
    { href: "#testimonials", label: "الشهادات" },
    { href: "#insights", label: "المقالات" },
    { href: "#contact", label: "تواصل" },
  ],
  en: [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#testimonials", label: "Certifications" },
    { href: "#insights", label: "Insights" },
    { href: "#contact", label: "Contact" },
  ],
} as const;

export default function Navbar() {
  const { isArabic, language } = useLanguage();
  const links = navLabels[language];
  const [active, setActive] = useState("#hero");
  const [isDark, setIsDark] = useState(true);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const sections = links.map(({ href }) => document.querySelector(href));
    const desktop = window.matchMedia("(min-width: 1024px)");
    let frame = 0;

    function updateSection() {
      frame = 0;
      const marker = Math.max(88, window.innerHeight * 0.28);
      let current = "#hero";
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= marker) {
          current = links[index].href;
        }
      });
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? "#contact" : current);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateSection);
    }

    function closeMenu() {
      setOpen(false);
    }

    updateSection();
    desktop.addEventListener("change", closeMenu);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      desktop.removeEventListener("change", closeMenu);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [links]);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    setIsDark(dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Keep the selected theme for this page when storage is disabled.
    }
  }

  function navigate(href: string) {
    const section = document.querySelector<HTMLElement>(href);
    if (!section) return;
    setOpen(false);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    section.scrollIntoView();
  }

  const navigation = links.map(({ href, label }) => (
    <a
      key={href}
      href={href}
      aria-current={active === href ? "location" : undefined}
      onClick={(event) => {
        event.preventDefault();
        navigate(href);
      }}
    >
      {label}
    </a>
  ));

  return (
    <nav
      ref={nav}
      className="portfolio-nav"
      aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="nav-bar">
        <a
          href="#hero"
          className="nav-brand"
          onClick={(event) => {
            event.preventDefault();
            navigate("#hero");
          }}
        >
          {isArabic ? "سمر عسيري" : "Samar Asiri"}
        </a>
        <div className="nav-desktop hidden lg:flex">{navigation}</div>
        <div className="nav-controls">
          <a
            href={isArabic ? "/en" : "/"}
            hrefLang={isArabic ? "en" : "ar"}
            aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
          >
            {isArabic ? "EN" : "AR"}
          </a>
          <button type="button" onClick={toggleTheme} aria-label={isArabic ? "تبديل الوضع" : "Toggle theme"}>
            {isDark ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}
          </button>
          <button
            ref={toggle}
            type="button"
            id="menu-toggle"
            className="lg:hidden"
            aria-controls="mobile-navigation"
            aria-expanded={open}
            aria-label={isArabic ? "القائمة" : "Menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>
      <div id="mobile-navigation" className="nav-mobile lg:hidden" hidden={!open}>
        {navigation}
      </div>
    </nav>
  );
}
