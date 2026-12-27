import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { expertise, expertiseCopy, technologies, otherTechnologies } from "@/data/expertise";
import "./skills.css";

function Technologies() {
  const { language } = useLanguage();
  const t = expertiseCopy[language];
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="expertise-tools mt-4 rounded-3xl border bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h3 className="text-xl font-bold sm:text-2xl">{t.tools}</h3>
        <button
          className="flex min-h-11 items-center gap-2 rounded-lg px-1 font-semibold text-primary hover:underline"
          aria-controls="other-technologies"
          aria-expanded={expanded}
          type="button"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? t.hide : t.show}
          <ChevronDown aria-hidden className={`size-5 motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-y-6 min-[440px]:grid-cols-4 md:grid-cols-8">
        {technologies.map(({ name, logo }) => (
          <li key={logo} className="flex flex-col items-center gap-2 font-semibold">
            <img width="36" height="36" loading="lazy" src={`/technologies/${logo}.svg`} alt="" />
            <bdi dir="ltr">{name}</bdi>
          </li>
        ))}
      </ul>
      <div id="other-technologies" aria-hidden={!expanded} className="expertise-more">
        <div className="overflow-hidden">
          <ul className="mt-6 grid grid-cols-2 gap-4 border-t pt-6 text-center font-medium sm:grid-cols-3 lg:grid-cols-5">
            {otherTechnologies.map((name) => <li key={name} dir="ltr">{name}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { language } = useLanguage();
  const t = expertiseCopy[language];
  const reduced = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="expertise-heading" className="bg-muted/30 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <header className="mb-9 text-center">
          <h2 id="expertise-heading" className="text-3xl font-bold md:text-4xl">{t.title}</h2>
          <p className="mt-3 text-lg font-medium text-muted-foreground">{t.description}</p>
        </header>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map(({ icon: Icon, featured, ...copy }, index) => {
            const { title, items } = copy[language];
            return (
              <motion.div
                key={title}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={reduced ? { duration: 0 } : { duration: 0.45, delay: index * 0.07 }}
                className={featured ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
              >
                <article className={`expertise-card ${featured ? "expertise-lead" : ""}`}>
                  <div className="expertise-heading">
                    <span className="expertise-icon"><Icon aria-hidden strokeWidth={1.8} /></span>
                    <h3 className="text-balance font-bold">{title}</h3>
                  </div>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>
                        {featured && <Check aria-hidden size={18} />}
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.div>
            );
          })}
        </div>
        <Technologies />
      </div>
    </section>
  );
}
