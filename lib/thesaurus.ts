import type { Editor } from "@tiptap/react";

export interface SynonymItem {
  word: string;
  pos?: string;
}

export function getTargetWordRange(editor: Editor): {
  word: string;
  from: number;
  to: number;
} | null {
  const { state } = editor;
  const { from, to, empty } = state.selection;

  if (!empty) {
    const selected = state.doc.textBetween(from, to, " ").trim();
    const match = selected.match(/[A-Za-z'-]+/);
    if (!match) return null;
    return { word: match[0], from, to };
  }

  const $pos = state.doc.resolve(from);
  const parentText = $pos.parent.textContent;
  const offset = $pos.parentOffset;

  const leftMatch = parentText.slice(0, offset).match(/[A-Za-z'-]+$/);
  const rightMatch = parentText.slice(offset).match(/^[A-Za-z'-]+/);

  const leftLen = leftMatch ? leftMatch[0].length : 0;
  const rightLen = rightMatch ? rightMatch[0].length : 0;

  if (leftLen + rightLen === 0) return null;

  const parentStart = $pos.start();
  return {
    word: parentText.slice(offset - leftLen, offset + rightLen),
    from: parentStart + offset - leftLen,
    to: parentStart + offset + rightLen,
  };
}

export async function fetchSynonyms(rawWord: string): Promise<SynonymItem[]> {
  const clean = rawWord.toLowerCase().trim();
  if (!clean) return [];

  const res = await fetch(
    `https://api.datamuse.com/words?rel_syn=${encodeURIComponent(clean)}&md=p&max=20`,
  );
  if (!res.ok) {
    throw new Error("Failed to fetch synonyms");
  }

  const data: Array<{ word: string; tags?: string[] }> = await res.json();
  const posMap: Record<string, string> = {
    n: "noun",
    v: "verb",
    adj: "adjective",
    adv: "adverb",
  };

  return data.map((item) => {
    const posTag = item.tags?.find((t) => ["n", "v", "adj", "adv"].includes(t));
    return {
      word: item.word,
      pos: posTag ? posMap[posTag] : undefined,
    };
  });
}
