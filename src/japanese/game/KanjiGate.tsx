import { useMemo, useState } from "react";
import { loadStats, saveStats } from "./words";
import { kindsFromParam, quickQuestion, type QuickKind } from "./quick/questions";
import { QuickCard } from "./quick/QuickCard";
import { useFurigana } from "./shared";

const PASS_KEY = "kotoba.gatePasses";
const LAST_KIND_KEY = "kotoba.gateLastKind";

/** Apps the gate can open after a right answer (?app=… in the link). */
export const GATE_APPS: Record<string, { name: string; url: string }> = {
  instagram: { name: "Instagram", url: "instagram://" },
  x: { name: "X", url: "twitter://" },
  youtube: { name: "YouTube", url: "youtube://" },
  facebook: { name: "Facebook", url: "fb://" },
};

function targetApp() {
  const key = new URLSearchParams(window.location.search).get("app") ?? "";
  return GATE_APPS[key.toLowerCase()] ?? null;
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadPasses(): { day: string; count: number } {
  try {
    const p = JSON.parse(localStorage.getItem(PASS_KEY) ?? "null") as { day: string; count: number } | null;
    return p && p.day === todayKey() ? p : { day: todayKey(), count: 0 };
  } catch {
    return { day: todayKey(), count: 0 };
  }
}

function lastKind(): QuickKind | undefined {
  try {
    return (localStorage.getItem(LAST_KIND_KEY) as QuickKind) ?? undefined;
  } catch {
    return undefined;
  }
}

/**
 * The gate: one quick question (reading, meaning, picture, particle,
 * conjugation or grammar, at random). Answer correctly to pass; with
 * ?app=…, a button then opens that app (never automatically, so there's
 * time to read the explanation). Opened at #kanji-gate. No sound.
 */
export function KanjiGate({ onOpenApp }: { onOpenApp: () => void }) {
  const kinds = useMemo(() => kindsFromParam(new URLSearchParams(window.location.search).get("types")), []);
  const [furigana] = useFurigana();
  const make = (prev?: QuickKind) => {
    const q = quickQuestion(kinds, prev);
    try {
      localStorage.setItem(LAST_KIND_KEY, q.kind);
    } catch {
      /* storage unavailable */
    }
    return q;
  };
  const [q, setQ] = useState(() => make(lastKind()));
  const [picked, setPicked] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const [passes, setPasses] = useState(loadPasses);
  const app = useMemo(targetApp, []);
  const passed = picked === q.answer;

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setTries((t) => t + 1);
    const right = i === q.answer;
    if (q.wordKey) {
      // Shared with the word games' progress.
      const stats = loadStats();
      const s = stats[q.wordKey] ?? { right: 0, wrong: 0, last: 0 };
      stats[q.wordKey] = { right: s.right + (right ? 1 : 0), wrong: s.wrong + (right ? 0 : 1), last: Date.now() };
      saveStats(stats);
    }
    if (right) {
      const next = { day: todayKey(), count: loadPasses().count + 1 };
      setPasses(next);
      try {
        localStorage.setItem(PASS_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
    }
  };

  const another = () => {
    setQ(make(q.kind));
    setPicked(null);
  };

  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-md flex-col px-4 pt-[calc(env(safe-area-inset-top,0px)+24px)] pb-[calc(env(safe-area-inset-bottom,0px)+24px)]">
      <div className="flex items-center gap-2 text-sm text-sumi-soft">
        <span className="jp grid h-8 w-8 place-items-center rounded-full bg-shu font-display text-white">言</span>
        <span className="flex-1">Quick gate{app ? ` · ${app.name}` : ""}</span>
        <span className="tabular-nums">Today: {passes.count} ✓</span>
      </div>

      <div className="flex flex-1 flex-col justify-center py-6">
        <QuickCard q={q} picked={picked} onPick={choose} furigana={furigana} />

        {picked !== null && (
          <div className={`mt-5 rounded-2xl p-5 text-center ${passed ? "bg-matcha/10" : "bg-shu/10"}`}>
            {passed ? (
              <>
                <p className="jp font-display text-2xl font-bold">正解！</p>
                <p className="mt-1 text-sm">
                  You're through{tries > 1 ? ` (after ${tries} tries)` : ""}.
                  {app ? ` Read the explanation, then tap below to open ${app.name}.` : " Switch back to your app."}
                </p>
                <div className="mt-4 flex flex-col items-center gap-2">
                  {app && (
                    <button
                      onClick={() => (window.location.href = app.url)}
                      className="w-full rounded-full bg-sumi px-6 py-3 font-semibold text-washi"
                    >
                      Open {app.name} →
                    </button>
                  )}
                  <button onClick={another} className="rounded-full border border-sumi/15 px-4 py-2 text-sm hover:bg-card">
                    One more question
                  </button>
                  <button onClick={onOpenApp} className="text-xs text-sumi-soft underline">
                    Go to Kotoba Clips instead
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="font-semibold">Not quite. Get one right to pass.</p>
                <button
                  onClick={another}
                  autoFocus
                  className="mt-4 rounded-full bg-shu px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Next question →
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
