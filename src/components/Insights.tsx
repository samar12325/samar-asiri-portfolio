import { articles, insightLabels } from "@/data/insights";
import { useLanguage } from "@/lib/language";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
export default function Insights() {
  const { language } = useLanguage();
  const labels = insightLabels[language];
  return (
    <section id="insights" className="bg-muted/30 py-20">
      <div className="container max-w-5xl px-4 space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          {labels.title}
        </h2>
        {articles.map((article) => {
          const t = article.content[language];
          return (
            <article
              key={article.id}
              className="rounded-xl bg-card overflow-hidden shadow-card grid md:grid-cols-[40%_1fr]"
            >
              <img
                src={article.image}
                loading="lazy"
                width="480"
                height="320"
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="p-6 space-y-4">
                <p className="text-sm text-primary font-semibold">
                  {t.category}
                </p>
                {article.publishedAt && (
                  <time dateTime={article.publishedAt}>
                    {new Intl.DateTimeFormat(language, {
                      dateStyle: "long",
                      timeZone: "UTC",
                    }).format(new Date(article.publishedAt))}
                  </time>
                )}
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="text-muted-foreground">{t.description}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="gradient-primary">
                        {labels.read}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90dvh] overflow-auto pt-12">
                      <DialogTitle className="leading-relaxed">
                        {t.title}
                      </DialogTitle>
                      <DialogDescription>{t.description}</DialogDescription>
                      {t.paragraphs.map((p) => (
                        <p className="leading-8" key={p}>
                          {p}
                        </p>
                      ))}
                    </DialogContent>
                  </Dialog>
                  {article.linkedInUrl && (
                    <a
                      className="text-primary underline"
                      target="_blank"
                      rel="noreferrer"
                      href={article.linkedInUrl}
                    >
                      {labels.link}
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
