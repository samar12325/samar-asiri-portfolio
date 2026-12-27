import { achievements, impactHeading } from "@/data/achievements";
import { useLanguage } from "@/lib/language";
import type { OpenStudy } from "@/data/certifications";
import AchievementCard from "./AchievementCard";
import "./achievements.css";


export default function Achievements({ openStudy }: { openStudy: OpenStudy }) {
  const { language } = useLanguage();
  const t = impactHeading[language];

  return (
    <section className="impact relative isolate pt-16 pb-8 md:pt-24" aria-labelledby="impact-title">
      <div className="mx-auto max-w-6xl px-4">
        <header className="mb-9 text-center md:mb-12">
          <span lang="en" className="impact-kicker text-xs font-bold text-primary">
            IMPACT IN NUMBERS
          </span>
          <h2 id="impact-title" className="my-4 text-balance text-3xl font-bold md:text-4xl">
            {t.title}
          </h2>
          <p className="mx-auto max-w-2xl text-balance leading-7 text-muted-foreground">
            {t.description}
          </p>
        </header>
        <div className="grid auto-rows-fr gap-4 min-[500px]:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <AchievementCard key={item.id} item={item} index={index} openStudy={openStudy} />
          ))}
        </div>
      </div>
    </section>
  );
}
