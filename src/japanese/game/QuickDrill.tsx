import { useState } from "react";
import { FuriganaButton, GameHeader, loadNumber, saveNumber, useFurigana } from "./shared";
import { QUICK_KINDS, quickQuestion, type QuickKind } from "./quick/questions";
import { QuickCard } from "./quick/QuickCard";
import { loadStats, saveStats } from "./words";

const KINDS_KEY = "kotoba.drillKinds";

function loadKinds(): QuickKind[] {
  try {
    const k = JSON.parse(localStorage.getItem(KINDS_KEY) ?? "null") as QuickKind[] | null;
    return k?.length ? k : QUICK_KINDS.map((x) => x.kind);
  } catch {
    return QUICK_KINDS.map((x) => x.kind);
  }
}

/** Endless mixed quick questions with a streak counter. Silent. */
export function QuickDrill({ onBack }: { onBack: () => void }) {
  const [furigana, toggleFurigana] = useFurigana();
  const [kinds, setKinds] = useState<QuickKind[]>(loadKinds);
  const [q, setQ] = useState(() => quickQuestion(kinds));
  const [picked, setPicked] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(() => loadNumber("kotoba.drillBest"));
  const [count, setCount] = useState({ right: 0, total: 0 });

  const toggleKind = (k: QuickKind) => {
    const next = kinds.includes(k) ? kinds.filter((x) => x !== k) : [...kinds, k];
    if (!next.length) return;
    setKinds(next);
    try {
      localStorage.setItem(KINDS_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
    setQ(quickQuestion(next));
    setPicked(null);
  };

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    const right = i === q.answer;
    setCount((c) => ({ right: c.right + (right ? 1 : 0), total: c.total + 1 }));
    if (q.wordKey) {
      const stats = loadStats();
      const s = stats[q.wordKey] ?? { right: 0, wrong: 0, last: 0 };
      stats[q.wordKey] = { right: s.right + (right ? 1 : 0), wrong: s.wrong + (right ? 0 : 1), last: Date.now() };
      saveStats(stats);
    }
    const n = right ? streak + 1 : 0;
    setStreak(n);
    if (n > best) {
      setBest(n);
      saveNumber("kotoba.drillBest", n);
    }
  };

  const next = () => {
    setQ(quickQuestion(kinds, q.kind));
    setPicked(null);
  };

  return (
    <div className="mx-auto max-w-md">
      <GameHeader
        jp="クイック練習"
        en="Quick drill"
        about="One quick question after another: readings, meanings, pictures, particles, conjugation and grammar."
        onBack={onBack}
        right={<FuriganaButton on={furigana} onToggle={toggleFurigana} />}
      />
      <div className="mb-4 flex flex-wrap gap-1.5">
        {QUICK_KINDS.map((k) => (
          <button
            key={k.kind}
            onClick={() => toggleKind(k.kind)}
            aria-pressed={kinds.includes(k.kind)}
            className={`rounded-full px-3 py-1 text-xs ${
              kinds.includes(k.kind) ? "bg-sumi text-washi" : "border border-sumi/15 text-sumi-soft hover:bg-washi-dark"
            }`}
          >
            <span className="jp">{k.jp}</span> {k.label}
          </button>
        ))}
      </div>
      <div className="mb-3 flex justify-between text-sm tabular-nums">
        <span>
          ✓ {count.right}/{count.total}
        </span>
        <span>
          🔥 {streak} <span className="text-sumi-soft">/ best {best}</span>
        </span>
      </div>
      <div className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-sumi/5">
        <QuickCard q={q} picked={picked} onPick={choose} furigana={furigana} />
        {picked !== null && (
          <div className="mt-4 flex justify-center">
            <button onClick={next} autoFocus className="rounded-full bg-sumi px-6 py-2.5 text-sm font-semibold text-washi">
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
