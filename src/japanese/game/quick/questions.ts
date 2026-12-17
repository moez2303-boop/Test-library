import { WORDS, shuffle, type GameWord } from "../words";
import { GRAMMAR_ITEMS } from "../grammar";
import { PARTICLE_ITEMS, PICTURE_WORDS, VERBS } from "./data";
import { FORM_LABELS, conjugate, mistakes, type VerbForm } from "./conjugate";

export type QuickKind = "reading" | "meaning" | "picture" | "particle" | "conjugation" | "grammar";

export const QUICK_KINDS: { kind: QuickKind; label: string; jp: string }[] = [
  { kind: "reading", label: "Kanji reading", jp: "読み方" },
  { kind: "meaning", label: "English → Japanese", jp: "意味" },
  { kind: "picture", label: "Picture words", jp: "絵" },
  { kind: "particle", label: "Particles", jp: "助詞" },
  { kind: "conjugation", label: "Conjugation", jp: "活用" },
  { kind: "grammar", label: "Grammar pairs", jp: "文法" },
];

export interface QuickQuestion {
  kind: QuickKind;
  /** Short instruction, e.g. "How do you read this?" */
  ask: string;
  /** Big emoji picture, for picture questions. */
  picture?: string;
  /** Main text (may contain {漢字|かんじ} readings). */
  main?: string;
  /** Smaller line under the main text. */
  sub?: string;
  /** Options; may contain {漢字|かんじ} readings. */
  options: string[];
  answer: number;
  /** Shown after answering. */
  explain: string;
  /** Options are long sentences (one per row) rather than short words. */
  wide?: boolean;
  /** Word-progress key (for the shared "mastered" stats), if any. */
  wordKey?: string;
}

const hasKanji = (s: string) => /[\u4e00-\u9fff]/.test(s);
const pick = <T,>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)];
const ruby = (w: { word: string; reading: string }) => (hasKanji(w.word) ? `{${w.word}|${w.reading}}` : w.word);

function withAnswer(correct: string, decoys: string[]): { options: string[]; answer: number } {
  const unique = [...new Set(decoys.filter((d) => d && d !== correct))].slice(0, 3);
  const options = shuffle([correct, ...unique]);
  return { options, answer: options.indexOf(correct) };
}

// --- 1. Kanji reading -------------------------------------------------------
const KANJI_WORDS = WORDS.filter((w) => hasKanji(w.word));

function similarity(a: string, b: string): number {
  let s = 0;
  if (a.length === b.length) s += 2;
  if (a[0] === b[0]) s += 3;
  if (a.at(-1) === b.at(-1)) s += 1.5;
  for (const ch of new Set(a)) if (b.includes(ch)) s += 1;
  return s + Math.random();
}

function readingQuestion(): QuickQuestion {
  const w = pick(KANJI_WORDS);
  const decoys = KANJI_WORDS.filter((x) => x.reading !== w.reading)
    .map((x) => ({ r: x.reading, s: similarity(w.reading, x.reading) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 6)
    .map((x) => x.r);
  return {
    kind: "reading",
    ask: "How do you read this?",
    main: w.word,
    ...withAnswer(w.reading, decoys),
    explain: `${w.word}（${w.reading}） = ${w.en}`,
    wordKey: w.word,
  };
}

// --- 2. English → Japanese --------------------------------------------------
function meaningQuestion(): QuickQuestion {
  const w = pick(WORDS);
  const isVerb = w.en.startsWith("to ");
  const pool = WORDS.filter((x) => x.word !== w.word && x.en.startsWith("to ") === isVerb && x.level === w.level);
  const decoys = shuffle(pool).slice(0, 3).map((x: GameWord) => ruby(x));
  return {
    kind: "meaning",
    ask: "Which word means this?",
    main: w.en,
    ...withAnswer(ruby(w), decoys),
    explain: `${w.word}（${w.reading}） = ${w.en}`,
    wordKey: w.word,
  };
}

// --- 3. Picture words -------------------------------------------------------
function pictureQuestion(): QuickQuestion {
  const p = pick(PICTURE_WORDS);
  const decoys = shuffle(PICTURE_WORDS.filter((x) => x.word !== p.word)).slice(0, 3).map(ruby);
  return {
    kind: "picture",
    ask: "What is this in Japanese?",
    picture: p.emoji,
    ...withAnswer(ruby(p), decoys),
    explain: `${p.word}（${p.reading}） = ${p.en}`,
  };
}

// --- 4. Particles -----------------------------------------------------------
function particleQuestion(): QuickQuestion {
  const it = pick(PARTICLE_ITEMS);
  const options = shuffle([...it.options]);
  return {
    kind: "particle",
    ask: "Fill in the particle",
    main: it.sentence.replace("＿", "（　）"),
    sub: it.en,
    options,
    answer: options.indexOf(it.options[0]),
    explain: `${it.options[0]}: ${it.note}`,
  };
}

// --- 5. Conjugation ---------------------------------------------------------
const FORMS: VerbForm[] = ["te", "ta", "nai", "potential", "passive", "causative", "volitional", "ba"];

function conjugationQuestion(): QuickQuestion {
  const v = pick(VERBS);
  const form = pick(FORMS);
  const correct = conjugate(v, form);
  const otherForms = FORMS.filter((f) => f !== form).map((f) => conjugate(v, f));
  const decoys = [...shuffle(mistakes(v, form)), ...shuffle(otherForms)].filter((d) => d !== correct);
  const label = FORM_LABELS[form];
  return {
    kind: "conjugation",
    ask: `Make the ${label.en}`,
    main: hasKanji(v.word) ? `{${v.word.replace(/[ぁ-ん]+$/, "")}|${v.reading.slice(0, v.reading.length - (v.word.match(/[ぁ-ん]+$/)?.[0].length ?? 0))}}${v.word.match(/[ぁ-ん]+$/)?.[0] ?? ""}` : v.word,
    sub: `${label.jp} · ${v.en}`,
    ...withAnswer(correct, decoys),
    explain: `${v.word} → ${correct} (${label.en}${v.cls === "godan" ? ", u-verb" : v.cls === "ichidan" ? ", ru-verb" : ", irregular"})`,
  };
}

// --- 6. Grammar pairs -------------------------------------------------------
function grammarQuestion(): QuickQuestion {
  const g = pick(GRAMMAR_ITEMS);
  const options = shuffle([g.right, g.wrong]);
  return {
    kind: "grammar",
    ask: "Which sentence fits?",
    main: g.context,
    sub: g.contextEn,
    options,
    answer: options.indexOf(g.right),
    explain: `${g.points[0]} vs ${g.points[1]}: ${g.explanation}`,
    wide: true,
  };
}

const MAKERS: Record<QuickKind, () => QuickQuestion> = {
  reading: readingQuestion,
  meaning: meaningQuestion,
  picture: pictureQuestion,
  particle: particleQuestion,
  conjugation: conjugationQuestion,
  grammar: grammarQuestion,
};

/** A random question from the allowed kinds, avoiding the kind just used. */
export function quickQuestion(kinds: QuickKind[], lastKind?: QuickKind): QuickQuestion {
  const allowed = kinds.length ? kinds : QUICK_KINDS.map((k) => k.kind);
  const choices = allowed.length > 1 ? allowed.filter((k) => k !== lastKind) : allowed;
  return MAKERS[pick(choices)]();
}

/** Parses "?types=reading,particle" into kinds; all kinds when absent or invalid. */
export function kindsFromParam(param: string | null): QuickKind[] {
  const valid = new Set(QUICK_KINDS.map((k) => k.kind));
  const kinds = (param ?? "").split(",").filter((k): k is QuickKind => valid.has(k as QuickKind));
  return kinds.length ? kinds : QUICK_KINDS.map((k) => k.kind);
}
