import { useEffect, useRef, type PointerEvent } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Achievement } from "@/data/achievements";
import { useLanguage } from "@/lib/language";
import type { OpenStudy } from "@/data/certifications";

type Props = { item: Achievement; index: number; openStudy: OpenStudy };

function spotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--x", `${event.clientX - rect.left}px`);
  card.style.setProperty("--y", `${event.clientY - rect.top}px`);
}

function formatNumber(value: number, ordinal: boolean, percent: boolean) {
  if (ordinal && value === 2) return "2nd";
  return percent ? `${value}%` : String(value).padStart(2, "0");
}

export default function AchievementCard({ item, index, openStudy }: Props) {
  const { language } = useLanguage();
  const { icon: Icon, target, variant, value } = item;
  const { title, description } = item[language];
  const ordinal = variant === "placement" && language === "en";
  const percent = variant === "percent";
  const finalValue = formatNumber(value, ordinal, percent);
  const card = useRef<HTMLElement>(null);
  const digits = useRef<HTMLSpanElement>(null);
  const visible = useInView(card, { once: true, amount: 0.08 });
  const reduced = useReducedMotion();
  const delay = index * 0.075;

  useEffect(() => {
    const node = digits.current;
    if (!node || reduced) return;
    node.textContent = formatNumber(0, ordinal, percent);
    if (!visible) return;

    const counter = animate(0, value, {
      duration: 1.75,
      delay,
      ease: percent ? "easeOut" : "linear",
      onUpdate(n) {
        const text = formatNumber(Math.floor(n), ordinal, percent);
        if (node.textContent !== text) node.textContent = text;
      },
    });
    return () => counter.stop();
  }, [visible, reduced, value, delay, ordinal, percent]);

  const arrow = <ArrowUpRight aria-hidden className="size-5 rtl:-scale-x-100" />;
  const label = `${finalValue} — ${title}. ${description}`;

  return (
    <article
      ref={card}
      className={`impact-entry ${visible ? "is-visible" : ""}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div
        className={`impact-card ${target ? "interactive" : ""}`}
        data-variant={variant}
        onPointerMove={target && !reduced ? spotlight : undefined}
      >
        <div className="mb-5 flex items-center justify-between">
          <span className="impact-icon"><Icon aria-hidden strokeWidth={1.8} /></span>
          {target && ("href" in target ? (
            <a href={target.href} aria-label={label} className="impact-action">{arrow}</a>
          ) : (
            <button
              type="button"
              aria-label={label}
              aria-haspopup="dialog"
              className="impact-action"
              onClick={(event) => openStudy(target.study, event.currentTarget)}
            >
              {arrow}
            </button>
          ))}
        </div>
        <div className="impact-value" dir="ltr">
          <span className="sr-only">{finalValue}</span>
          <span aria-hidden ref={digits}>{finalValue}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug md:text-xl">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
    </article>
  );
}
