// components/manuscript/ManuscriptStoreSync.tsx
"use client";

import { useEffect } from "react";
import useManuscriptStore from "@/store/manuscriptStore";
import type { Manuscript } from "@/types/manuscript";

export default function ManuscriptStoreSync({
  manuscript,
  projectId,
}: {
  manuscript: Manuscript | null;
  projectId: string;
}) {
  const setManuscript = useManuscriptStore((state) => state.setManuscript);
  const setProjectId = useManuscriptStore((state) => state.setProjectId);

  useEffect(() => {
    if (manuscript) {
      setManuscript(manuscript);
    }
    setProjectId(projectId);
  }, [manuscript, setManuscript, projectId, setProjectId]);

  return null;
}
