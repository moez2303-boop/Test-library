import type { Verb } from "./data";

export type VerbForm = "te" | "ta" | "nai" | "potential" | "passive" | "causative" | "volitional" | "ba";

export const FORM_LABELS: Record<VerbForm, { jp: string; en: string }> = {
  te: { jp: "て形", en: "te-form" },
  ta: { jp: "た形", en: "past (ta-form)" },
  nai: { jp: "ない形", en: "negative (nai-form)" },
  potential: { jp: "可能形", en: "potential (can do)" },
  passive: { jp: "受身形", en: "passive" },
  causative: { jp: "使役形", en: "causative (make/let)" },
  volitional: { jp: "意向形", en: "volitional (let's)" },
  ba: { jp: "ば形", en: "conditional (ba-form)" },
};

// Godan rows: ending → [a, i, e, o] sounds.
const ROWS: Record<string, [string, string, string, string]> = {
  う: ["わ", "い", "え", "お"],
  く: ["か", "き", "け", "こ"],
  ぐ: ["が", "ぎ", "げ", "ご"],
  す: ["さ", "し", "せ", "そ"],
  つ: ["た", "ち", "て", "と"],
  ぬ: ["な", "に", "ね", "の"],
  ぶ: ["ば", "び", "べ", "ぼ"],
  む: ["ま", "み", "め", "も"],
  る: ["ら", "り", "れ", "ろ"],
};

function godanTe(stem: string, end: string, past: boolean, word: string): string {
  const t = past ? "た" : "て";
  const d = past ? "だ" : "で";
  if (word === "行く") return stem + "っ" + t;
  switch (end) {
    case "う":
    case "つ":
    case "る":
      return stem + "っ" + t;
    case "む":
    case "ぶ":
    case "ぬ":
      return stem + "ん" + d;
    case "く":
      return stem + "い" + t;
    case "ぐ":
      return stem + "い" + d;
    case "す":
      return stem + "し" + t;
  }
  return word;
}

/** Conjugates a verb (written form, kanji kept). */
export function conjugate(v: Verb, form: VerbForm): string {
  if (v.cls === "suru") {
    const p = v.word.slice(0, -2);
    const m: Record<VerbForm, string> = {
      te: "して", ta: "した", nai: "しない", potential: "できる",
      passive: "される", causative: "させる", volitional: "しよう", ba: "すれば",
    };
    return p + m[form];
  }
  if (v.cls === "kuru") {
    const m: Record<VerbForm, string> = {
      te: "来て", ta: "来た", nai: "来ない", potential: "来られる",
      passive: "来られる", causative: "来させる", volitional: "来よう", ba: "来れば",
    };
    return m[form];
  }
  if (v.cls === "ichidan") {
    const s = v.word.slice(0, -1);
    const m: Record<VerbForm, string> = {
      te: "て", ta: "た", nai: "ない", potential: "られる",
      passive: "られる", causative: "させる", volitional: "よう", ba: "れば",
    };
    return s + m[form];
  }
  const end = v.word.slice(-1);
  const stem = v.word.slice(0, -1);
  const [a, , e, o] = ROWS[end];
  switch (form) {
    case "te":
      return godanTe(stem, end, false, v.word);
    case "ta":
      return godanTe(stem, end, true, v.word);
    case "nai":
      return stem + a + "ない";
    case "potential":
      return stem + e + "る";
    case "passive":
      return stem + a + "れる";
    case "causative":
      return stem + a + "せる";
    case "volitional":
      return stem + o + "う";
    case "ba":
      return stem + e + "ば";
  }
}

/** Typical learner mistakes for a form (wrong verb class, wrong sound change). */
export function mistakes(v: Verb, form: VerbForm): string[] {
  const out: string[] = [];
  if (v.cls === "godan") {
    const asIchidan: Verb = { ...v, cls: "ichidan" };
    out.push(conjugate(asIchidan, form)); // e.g. 書くて-style errors
    if (form === "te" || form === "ta") {
      const stem = v.word.slice(0, -1);
      const t = form === "te" ? "て" : "た";
      out.push(stem + "っ" + t, stem + "い" + t, stem + "ん" + (form === "te" ? "で" : "だ"));
    }
  } else if (v.cls === "ichidan") {
    const end = "る";
    const stem = v.word.slice(0, -1);
    const [a, , e, o] = ROWS[end];
    const asGodan: Record<VerbForm, string> = {
      te: stem + "って", ta: stem + "った", nai: stem + a + "ない", potential: stem + e + "る",
      passive: stem + a + "れる", causative: stem + a + "せる", volitional: stem + o + "う", ba: stem + e + "ば",
    };
    out.push(asGodan[form]);
    if (form === "potential") out.push(stem + "れる"); // ら抜き: common but non-standard
  }
  return out;
}
