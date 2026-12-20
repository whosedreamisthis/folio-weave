import { Character } from "@/types/character";
import { Manuscript } from "@/types/manuscript";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type ExpandedKeysUpdater = Set<string> | ((prev: Set<string>) => Set<string>);
type ManuscriptUpdater =
  | Manuscript
  | null
  | ((prev: Manuscript | null) => Manuscript | null);
type ScrollToKeyUpdater =
  | string
  | null
  | ((prev: string | null) => string | null);
type CharactersUpdater =
  | Record<number, Character>
  | ((prev: Record<number, Character>) => Record<number, Character>);

interface ManuscriptState {
  activeNode: string;
  setActiveNode: (node: string) => void;
  scrollToKey: string | null;
  setScrollToKey: (key: ScrollToKeyUpdater) => void;
  projectId: string;
  setProjectId: (id: string) => void;
  manuscript: Manuscript | null;
  setManuscript: (m: ManuscriptUpdater) => void;
  characters: Record<number, Character>;
  setCharacters: (c: CharactersUpdater) => void;
  expandedKeys: Set<string>;
  setExpandedKeys: (keys: ExpandedKeysUpdater) => void;
  updateCharacterInStore: (
    characterId: number,
    patch: Partial<Character>,
  ) => void;
}

const useManuscriptStore = create<ManuscriptState>()(
  persist(
    (set) => ({
      activeNode: "",
      setActiveNode: (node) => set({ activeNode: node }),
      scrollToKey: null,
      setScrollToKey: (key) =>
        set((state) => ({
          scrollToKey: typeof key === "function" ? key(state.scrollToKey) : key,
        })),
      projectId: "",
      setProjectId: (id) => set({ projectId: id }),
      manuscript: null,
      setManuscript: (m) =>
        set((state) => ({
          manuscript: typeof m === "function" ? m(state.manuscript) : m,
        })),
      characters: {},
      setCharacters: (c) =>
        set((state) => ({
          characters: typeof c === "function" ? c(state.characters) : c,
        })),
      expandedKeys: new Set(),
      setExpandedKeys: (keys) =>
        set((state) => ({
          expandedKeys:
            typeof keys === "function" ? keys(state.expandedKeys) : keys,
        })),
      updateCharacterInStore: (characterId, patch) =>
        set((state) => {
          const existing = state.characters[characterId];
          if (!existing) return state;
          return {
            characters: {
              ...state.characters,
              [characterId]: { ...existing, ...patch },
            },
          };
        }),
    }),
    {
      name: "manuscript-store",
      // Only persist activeSceneId; leave manuscript in memory (hydrated from DB)
      partialize: (state) => ({ activeNode: state.activeNode }),
    },
  ),
);
export default useManuscriptStore;
