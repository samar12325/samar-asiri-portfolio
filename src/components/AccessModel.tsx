import { access } from "@/data/insights";
import { useLanguage } from "@/lib/language";
export default function AccessModel() {
  const t = access[useLanguage().language];
  return (
    <section className="rounded-xl bg-muted/50 p-4">
      <h3 className="font-bold text-xl">{t.title}</h3>
      <svg
        viewBox="0 0 340 244"
        className="w-full max-w-lg mx-auto my-4"
        aria-label={t.title}
        role="img"
      >
        <path
          d="M170 42v13H83v17m87-17h87v17M83 110v14h174v-14m-87 14v14m0 38v24"
          stroke="currentColor"
          className="text-primary"
          strokeWidth="2"
          fill="none"
        />
        {[
          [170, 23, 204],
          [83, 91, 158],
          [257, 91, 158],
          [170, 157, 220],
          [170, 219, 220],
        ].map(([x, y, w], i) => (
          <g key={i}>
            <rect
              x={x - w / 2}
              y={y - 19}
              width={w}
              height="38"
              rx="10"
              className={
                i === 3 ? "fill-[#5544bc]" : "fill-card stroke-primary"
              }
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              fontWeight="600"
              fontSize="13"
              className={i === 3 ? "fill-white" : "fill-foreground"}
            >
              {t.nodes[i]}
            </text>
          </g>
        ))}
      </svg>
      {t.body.map((p) => (
        <p className="mt-3 leading-7" key={p}>
          {p}
        </p>
      ))}
    </section>
  );
}
