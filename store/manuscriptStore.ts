import { Manuscript } from "@/types/manuscript";
import { create } from "zustand";
import { persist } from "zustand/middleware";
interface ManuscriptState {
  activeNode: string;
  setActiveNode: (node: string) => void;
  projectId: string;
  setProjectId: (id: string) => void;
  manuscript: Manuscript | null;
  setManuscript: (m: Manuscript | null) => void;
}

const useManuscriptStore = create<ManuscriptState>()(
  persist(
    (set) => ({
      activeNode: "",
      setActiveNode: (node) => set({ activeNode: node }),
      projectId: "",
      setProjectId: (id) => set({ projectId: id }),
      manuscript: null,
      setManuscript: (m) => set({ manuscript: m }),
    }),
    {
      name: "manuscript-store",
      // Only persist activeSceneId; leave manuscript in memory (hydrated from DB)
      partialize: (state) => ({ activeNode: state.activeNode }),
    },
  ),
);
export default useManuscriptStore;
