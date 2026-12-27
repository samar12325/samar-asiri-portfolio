import { articles, insightLabels } from "@/data/insights";
import { useLanguage } from "@/lib/language";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export default function Insights() {
  const { language } = useLanguage();
  const labels = insightLabels[language];
  const ar = language === "ar";
  const Arrow = ar ? ArrowLeft : ArrowRight;
  return (
    <section id="insights" className="bg-muted/30 py-20" dir={ar ? "rtl" : "ltr"}>
      <div className="container mx-auto max-w-5xl px-4 space-y-10">
        <header className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold">{labels.title}</h2>
          <p className="text-muted-foreground">{ar ? "أشارك تجاربي في إدارة المشاريع التقنية وتحليل الأنظمة واتخاذ القرارات الهندسية." : "Exploring technical project management, systems analysis and engineering decisions."}</p>
        </header>
        {articles.map((article) => {
          const t = article.content[language];
          return (
            <article key={article.id} className="group rounded-2xl border border-border bg-card overflow-hidden grid md:grid-cols-[40%_1fr] transition-shadow hover:shadow-lg">
              <Link to={`${ar ? "" : "/en"}/articles/${article.id}`} className="block overflow-hidden" aria-label={t.title}>
                <img src={article.image} loading="lazy" width="480" height="320" alt="" className="w-full aspect-[3/2] md:h-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
              </Link>
              <div className="p-6 md:p-8 flex flex-col justify-center gap-4">
                <p className="text-sm text-primary font-semibold">{t.category}</p>
                {article.publishedAt && <time className="text-sm text-muted-foreground" dateTime={article.publishedAt}>{new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.publishedAt))}</time>}
                <h3 className="text-xl md:text-2xl font-bold leading-relaxed">{t.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{t.description}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Button asChild className="gradient-primary"><Link to={`${ar ? "" : "/en"}/articles/${article.id}`}>{labels.read}<Arrow size={17} aria-hidden="true" /></Link></Button>
                  {article.linkedInUrl && <a className="text-primary underline" target="_blank" rel="noreferrer" href={article.linkedInUrl}>{labels.link}</a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
