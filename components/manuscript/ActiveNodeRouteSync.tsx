// components/manuscript/ActiveNodeRouteSync.tsx
"use client";

import { useEffect } from "react";
import useManuscriptStore from "@/store/manuscriptStore";

export default function ActiveNodeRouteSync({ nodeKey }: { nodeKey: string }) {
  const activeNode = useManuscriptStore((state) => state.activeNode);
  const setActiveNode = useManuscriptStore((state) => state.setActiveNode);

  useEffect(() => {
    if (nodeKey && activeNode !== nodeKey) {
      setActiveNode(nodeKey);
    }
  }, [nodeKey, activeNode, setActiveNode]);

  return null;
}
