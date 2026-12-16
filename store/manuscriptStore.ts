import { Manuscript } from "@/types/manuscript";
import { create } from "zustand";

interface ManuscriptState {
  projectId: string;
  setProjectId: (id: string) => void;
  manuscript: Manuscript | null;
  setManuscript: (m: Manuscript | null) => void;
}

const useManuscriptStore = create<ManuscriptState>()((set) => ({
  projectId: "",
  setProjectId: (id) => set({ projectId: id }),
  manuscript: null,
  setManuscript: (m) => set({ manuscript: m }),
}));
export default useManuscriptStore;
