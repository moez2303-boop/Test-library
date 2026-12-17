import { Ruby } from "../../manga/Ruby";
import { QUICK_KINDS, type QuickQuestion } from "./questions";

/** One quick question: picture or text, then 2–4 options. Silent by design. */
export function QuickCard({
  q,
  picked,
  onPick,
  furigana,
}: {
  q: QuickQuestion;
  picked: number | null;
  onPick: (i: number) => void;
  furigana: boolean;
}) {
  const kind = QUICK_KINDS.find((k) => k.kind === q.kind)!;
  const answered = picked !== null;
  const bigText = q.kind === "reading" || q.kind === "conjugation" || q.kind === "meaning";
  return (
    <div>
      <p className="text-center text-sm text-sumi-soft">
        <span className="jp mr-1.5 rounded-full bg-washi-dark px-2 py-0.5 text-xs text-sumi">{kind.jp}</span>
        {q.ask}
      </p>

      {q.picture && (
        <p className="mt-4 text-center text-8xl leading-none" role="img" aria-label="picture to name">
          {q.picture}
        </p>
      )}
      {q.main && (
        <p
          className={`jp mt-4 text-center leading-relaxed ${
            bigText ? (q.kind === "meaning" ? "text-3xl font-semibold" : "font-display text-5xl font-bold") : "text-xl"
          } ${q.kind === "meaning" ? "font-sans" : ""}`}
        >
          {/* Readings stay hidden on reading questions: that's the question. */}
          <Ruby text={q.main} show={furigana && q.kind !== "reading"} />
        </p>
      )}
      {q.sub && <p className="mt-2 text-center text-sm text-sumi-soft">{q.sub}</p>}

      <div className={`mt-6 grid gap-3 ${q.wide ? "grid-cols-1" : "grid-cols-2"}`}>
        {q.options.map((o, i) => {
          const style = !answered
            ? "border-sumi/15 bg-card hover:border-sumi/40"
            : i === q.answer
              ? "border-matcha bg-matcha/10"
              : i === picked
                ? "border-shu bg-shu/10"
                : "border-sumi/10 bg-card opacity-50";
          return (
            <button
              key={o + i}
              disabled={answered}
              onClick={() => onPick(i)}
              className={`jp min-h-16 rounded-2xl border-2 px-3 py-2 ${q.wide ? "text-left text-base leading-loose" : "text-xl"} ${style}`}
            >
              <Ruby text={o} show={furigana} />
            </button>
          );
        })}
      </div>

      {answered && <p className="mt-4 text-center text-sm text-sumi-soft">{q.explain}</p>}
    </div>
  );
}
