import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Link2, Linkedin } from "lucide-react";
import { articles } from "@/data/insights";
import type { Language } from "@/lib/language";
import NotFound from "./NotFound";

const headings = {
  ar: ["المشكلة التي واجهتنا", "لماذا اخترنا النموذج الهجين؟", "من الصلاحيات إلى تتبع المسؤولية"],
  en: ["The problem", "Why a hybrid model?", "From permissions to accountability"],
};

export default function ArticlePage({ language }: { language: Language }) {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);
  const t = article?.content[language];
  const ar = language === "ar";
  const home = ar ? "/" : "/en";
  const Back = ar ? ArrowRight : ArrowLeft;
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => {
    window.scrollTo(0, 0);
    setCopyStatus("");
    if (!t) return;
    const previousTitle = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = meta?.content;
    document.title = `${t.title} | ${ar ? "سمر عسيري" : "Samar Asiri"}`;
    if (meta) meta.content = t.description;
    return () => { document.title = previousTitle; if (meta && previousDescription !== undefined) meta.content = previousDescription; };
  }, [t, ar]);
  if (!article || !t) return <NotFound />;
  const minutes = Math.max(1, Math.ceil(t.paragraphs.join(" ").trim().split(/\s+/).length / 200));
  const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`;
  return (
    <div dir={ar ? "rtl" : "ltr"} lang={language} className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav className="mx-auto max-w-6xl px-5 py-5 flex flex-wrap items-center justify-between gap-4" aria-label={ar ? "التنقل" : "Navigation"}>
          <Link to={home} className="font-bold text-lg">{ar ? "سمر عسيري" : "Samar Asiri"}</Link>
          <div className="flex items-center gap-5 text-sm">
            <a href={`${home}#insights`} className="hover:text-primary">{ar ? "المقالات" : "Articles"}</a>
            <Link to={`${ar ? "/en" : ""}/articles/${article.id}`} className="hover:text-primary">{ar ? "EN" : "العربية"}</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10 md:py-16">
        <a href={`${home}#insights`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><Back size={17} />{ar ? "العودة إلى المقالات" : "Back to articles"}</a>
        <article className="mt-10">
          <header className="mx-auto max-w-3xl text-center space-y-5">
            <p className="text-sm font-semibold text-primary">{t.category}</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-relaxed">{t.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.description}</p>
            <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
              <span>{ar ? "بقلم سمر عامر عسيري" : "By Samar Amer Asiri"}</span><span aria-hidden="true">·</span><span>{ar ? `مدة القراءة: ${minutes} د` : `${minutes} min read`}</span>
              {article.publishedAt && <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.publishedAt))}</time>}
            </div>
          </header>
          <img src={article.image} alt="" className="mx-auto mt-10 w-full max-w-3xl max-h-[360px] object-contain rounded-2xl bg-card border border-border" />
          <div className="mx-auto max-w-3xl mt-12 space-y-9">
            {t.paragraphs.map((paragraph, index) => <section key={index} className="space-y-3">
              {article.id === "937-access" && headings[language][index] && <h2 className="text-xl md:text-2xl font-bold">{headings[language][index]}</h2>}
              <p className="text-base md:text-lg leading-[2] text-foreground/90">{paragraph}</p>
            </section>)}
            <footer className="border-t border-border pt-6 flex flex-wrap gap-3 items-center">
              <a href={shareUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-3 hover:bg-muted"><Linkedin size={18} />{ar ? "مشاركة على LinkedIn" : "Share on LinkedIn"}</a>
              <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); setCopyStatus(ar ? "تم نسخ الرابط" : "Link copied"); } catch { setCopyStatus(ar ? "تعذر النسخ؛ انسخي الرابط من المتصفح" : "Copy the URL from your browser"); } }} className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-3 hover:bg-muted"><Link2 size={18} />{ar ? "نسخ الرابط" : "Copy link"}</button>
              <span role="status" className="text-sm text-muted-foreground">{copyStatus}</span>
            </footer>
          </div>
        </article>
      </main>
    </div>
  );
}
