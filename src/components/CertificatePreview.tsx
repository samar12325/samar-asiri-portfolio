import { useRef, useState, type ReactElement } from "react";
import { ExternalLink, ZoomIn, ZoomOut } from "lucide-react";
import { certificatePath, testimonialContent, type Certificate } from "@/data/certifications";
import { useLanguage } from "@/lib/language";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

function DocumentViewer({ doc }: { doc: Certificate }) {
  const { language } = useLanguage();
  const t = testimonialContent[language];
  const [zoom, setZoom] = useState(100);
  const [ratio, setRatio] = useState(1);
  const [failed, setFailed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);

  function resize(next: number) {
    const pane = viewport.current;
    const image = pane?.querySelector("img");
    if (!pane || !image) return;

    // Keep the same point in the document centered as its size changes.
    const x = (pane.scrollLeft + pane.clientWidth / 2 - image.offsetLeft) / image.offsetWidth;
    const y = (pane.scrollTop + pane.clientHeight / 2 - image.offsetTop) / image.offsetHeight;
    setZoom(next);
    requestAnimationFrame(() => {
      pane.scrollLeft = image.offsetLeft + image.offsetWidth * x - pane.clientWidth / 2;
      pane.scrollTop = image.offsetTop + image.offsetHeight * y - pane.clientHeight / 2;
    });
  }

  return (
    <>
      <DialogTitle className="max-h-[20dvh] overflow-auto px-5 pe-12 pt-4 text-base leading-relaxed sm:text-lg">
        {doc[language]}
      </DialogTitle>
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-3 sm:px-5">
        <div dir="ltr" className="flex items-center gap-1 rounded-xl border bg-card">
          <Button size="icon" variant="ghost" aria-label={t.zoomOut} disabled={failed || zoom <= 50} onClick={() => resize(zoom - 25)}>
            <ZoomOut aria-hidden />
          </Button>
          <button className="min-w-12 rounded-md py-2 text-sm font-semibold tabular-nums" aria-label={t.reset} title={t.reset} disabled={failed} onClick={() => resize(100)}>
            <span aria-live="polite">{zoom}%</span>
          </button>
          <Button size="icon" variant="ghost" aria-label={t.zoomIn} disabled={failed || zoom >= 300} onClick={() => resize(zoom + 25)}>
            <ZoomIn aria-hidden />
          </Button>
        </div>
        <Button asChild variant="outline" className="credential-action px-3">
          <a href={certificatePath(doc, "pdf")} target="_blank" rel="noopener noreferrer">
            <ExternalLink aria-hidden /> {t.open}
          </a>
        </Button>
      </div>
      <div
        className="relative flex min-h-0 overflow-auto overscroll-contain border-t bg-muted focus-visible:outline-primary [container-type:size]"
        ref={viewport}
        dir="ltr"
        role="region"
        aria-label={doc[language]}
        tabIndex={0}
      >
        {failed ? (
          <p dir="auto" className="m-auto p-4">{t.error}</p>
        ) : (
          <img
            className="m-auto h-auto max-w-none shrink-0 object-contain"
            style={{ width: `calc(min(96cqw, ${96 * ratio}cqh) * ${zoom / 100})` }}
            src={certificatePath(doc, "jpg")}
            alt={doc[language]}
            onLoad={({ currentTarget }) => setRatio(currentTarget.naturalWidth / currentTarget.naturalHeight)}
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </>
  );
}

export default function CertificatePreview({ doc, children }: { doc: Certificate; children: ReactElement }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="credentials credential-viewer h-[92dvh] w-[96vw] max-w-5xl grid-cols-1 grid-rows-[auto_auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-2xl p-0 sm:rounded-2xl"
      >
        <DocumentViewer doc={doc} />
      </DialogContent>
    </Dialog>
  );
}
