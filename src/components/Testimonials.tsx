import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Building2, Eye, FileBadge } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { useLanguage } from "@/lib/language";
import {
  certificatePath, experienceCertificates, groups, testimonialContent,
  volunteeringCertificate, type OpenStudy,
} from "@/data/certifications";
import CertificatePreview from "./CertificatePreview";
import "./credentials.css";

function Reveal({ children, index = 0 }: {
  children: ReactNode; index?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={reduced ? { duration: 0 } : { duration: 0.32, delay: index * 0.045 }}
    >
      {children}
    </motion.div>
  );
}

function FeaturedAward() {
  const { language } = useLanguage();
  const t = testimonialContent[language];
  return (
    <Reveal>
      <article id="featured-award" tabIndex={-1} className="credential-panel credential-award scroll-mt-24">
        <p className="credential-meta"><Award size={22} aria-hidden />{t.field}</p>
        <h3 className="mb-2 mt-5 text-3xl font-semibold leading-tight">{t.place}</h3>
        <p className="mb-6 text-lg font-medium">{t.competition}</p>
        <div className="credential-actions">
          <CertificatePreview doc={volunteeringCertificate}>
            <button className="credential-action">
              <Eye size={18} aria-hidden />{t.appreciation}
            </button>
          </CertificatePreview>
        </div>
      </article>
    </Reveal>
  );
}

function ExperienceCertificates({ openStudy }: { openStudy: OpenStudy }) {
  const { language } = useLanguage();
  const t = testimonialContent[language];
  return (
    <div className="mt-10">
      <h3 className="mb-5 text-xl font-semibold sm:text-2xl">{t.experience}</h3>
      <div className="grid auto-rows-fr gap-5 md:grid-cols-2">
        {Object.values(experienceCertificates).map((doc, index) => (
          <Reveal key={doc.id} index={index}>
            <article className="credential-panel credential-card relative h-full">
              <div className="credential-body">
                <div className="credential-thumbnail">
                  <img src={certificatePath(doc, "jpg")} loading="lazy" decoding="async" alt="" />
                </div>
                <div>
                  <p className="credential-meta">
                    <FileBadge size={20} aria-hidden />{t.type}
                  </p>
                  <h4 className="my-2 text-xl font-semibold leading-snug">{doc.project[language]}</h4>
                  <p className="credential-meta">
                    <Building2 className="size-5 shrink-0" aria-hidden />{t.issuer}
                  </p>
                </div>
              </div>
              <div className="credential-actions">
                <CertificatePreview doc={doc}>
                  <button
                    aria-label={`${t.preview} — ${doc.project[language]}`}
                    className="credential-preview credential-action"
                  >
                    <Eye aria-hidden size={18} />{t.preview}
                  </button>
                </CertificatePreview>
                <button
                  className="credential-link relative z-10"
                  aria-label={`${t.project} — ${doc.project[language]}`}
                  aria-haspopup="dialog"
                  onClick={(event) => openStudy(doc.study, event.currentTarget)}
                >
                  {t.project}<ArrowUpRight aria-hidden className="size-5 rtl:-scale-x-100" />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function DocumentGroups() {
  const { language, isArabic } = useLanguage();
  const [expanded, setExpanded] = useState<string[]>([]);

  useEffect(() => {
    function revealGroup() {
      const id = window.location.hash.slice(1);
      if (groups.some((group) => group.id === id)) {
        setExpanded((current) => current.includes(id) ? current : [...current, id]);
      }
    }
    revealGroup();
    window.addEventListener("hashchange", revealGroup);
    return () => window.removeEventListener("hashchange", revealGroup);
  }, []);

  function changeGroups(next: string[]) {
    setExpanded(next);
    // Clear a collapsed group's fragment so following the same link reopens it.
    const { hash, pathname, search } = window.location;
    const id = hash.slice(1);
    if (expanded.includes(id) && !next.includes(id)) {
      window.history.replaceState(window.history.state, "", pathname + search);
    }
  }

  return (
    <Accordion
      type="multiple"
      value={expanded}
      onValueChange={changeGroups}
      dir={isArabic ? "rtl" : "ltr"}
      className="grid content-start gap-2.5"
    >
      {groups.map(({ id, icon: Icon, docs, ...title }, index) => (
        <Reveal key={id} index={index}>
          <AccordionItem id={id} value={id} className="credential-panel scroll-mt-24 px-4 sm:px-5">
            <AccordionTrigger className="min-h-16 gap-3 rounded-lg py-3 text-start text-base font-semibold hover:no-underline">
              <span className="shrink-0">
                <Icon aria-hidden size={22} />
              </span>
              <span className="flex-1">{title[language]}</span>
              <span className="credential-secondary text-sm font-medium tabular-nums">{docs.length}</span>
            </AccordionTrigger>
            <AccordionContent>
              {docs.map((doc) => (
                <CertificatePreview key={doc.id} doc={doc}>
                  <button className="flex w-full items-center gap-3 border-t px-1 py-4 text-start text-base font-medium leading-relaxed hover:underline focus-visible:-outline-offset-2">
                    <img className="h-14 w-16 shrink-0 rounded border object-contain" loading="lazy" alt="" src={certificatePath(doc, "jpg")} />
                    <span className="flex-1">{doc[language]}</span>
                    <Eye className="size-5 shrink-0" aria-hidden />
                  </button>
                </CertificatePreview>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Reveal>
      ))}
    </Accordion>
  );
}

export default function Testimonials({ openStudy }: { openStudy: OpenStudy }) {
  const { language } = useLanguage();
  const t = testimonialContent[language];
  return (
    <section id="testimonials" className="credentials py-16 md:py-20" aria-labelledby="credentials-title">
      <div className="mx-auto max-w-6xl px-4">
        <header className="mb-8">
          <h2 id="credentials-title" className="text-balance text-3xl font-semibold leading-tight md:text-4xl">{t.title}</h2>
          <p className="credential-secondary mt-3 text-lg">{t.description}</p>
        </header>
        <div className="grid items-start gap-5 md:grid-cols-2">
          <FeaturedAward />
          <DocumentGroups />
        </div>
        <ExperienceCertificates openStudy={openStudy} />
      </div>
    </section>
  );
}
