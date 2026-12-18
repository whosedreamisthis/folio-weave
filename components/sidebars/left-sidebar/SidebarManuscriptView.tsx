"use client";
import {
  type ReactNode,
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";
import { Manuscript, Chapter, Part, Scene } from "@/types/manuscript";
import { isManuscript, isChapter, isPart } from "@/lib/manuscriptUtils";
import LeftSidebarTitle from "./LeftSidebarTitle";
import { Bookmark, Layers, ScrollText } from "lucide-react";
import SidebarManuscriptHead from "./SidebarManuscriptHead";
import useManuscriptStore from "@/store/manuscriptStore";

export default function SidebarManuscriptView({
  manuscript,
  firstScene,
}: {
  manuscript: Manuscript | null | undefined;
  firstScene: Scene | null;
}) {
  const activeNode = useManuscriptStore((state) => state.activeNode);
  const setActiveNode = useManuscriptStore((state) => state.setActiveNode);
  const expandedKeys = useManuscriptStore((state) => state.expandedKeys);
  const setExpandedKeys = useManuscriptStore((state) => state.setExpandedKeys);
  const scrollToKey = useManuscriptStore((state) => state.scrollToKey);
  const setScrollToKey = useManuscriptStore((state) => state.setScrollToKey);

  const nodeRefs = useRef(new Map());
  const registerNodeRef = useCallback(
    (key: string) => (el: HTMLElement | null) => {
      console.log("EL", el, "key", key);
      if (el) {
        nodeRefs.current.set(key, el);
      } else {
        nodeRefs.current.delete(key);
      }
    },
    [],
  );

  useEffect(() => {
    console.log("SCrolltokey", scrollToKey);
    if (!scrollToKey) return;

    const targetEl = nodeRefs.current.get(scrollToKey);
    console.log("targetEl", targetEl);
    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
      setScrollToKey(null);
    }
  }, [scrollToKey, setScrollToKey, manuscript]);

  const toggleExpanded = (key: string) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };
  const [manuscriptExpanded, setManuscriptExpanded] = useState<boolean>(true);

  useEffect(() => {
    async function setup() {
      // await clearManuscriptDB();
      // await seedInitialManuscriptIfEmpty(initialManuscriptStore);

      if (!manuscript) {
        return;
      }

      const root = manuscript;

      const keys = new Set<string>();

      for (const partId of Object.keys(manuscript.parts)) {
        keys.add(`part:${partId}`);
      }
      for (const chapterId of Object.keys(manuscript.chapters)) {
        keys.add(`chapter:${chapterId}`);
      }
      setExpandedKeys(keys);
    }
    setup();
  }, []);
  const renderManuscriptTree = (
    manuscript: Manuscript,
    root: Manuscript | Chapter | Part,
    level: number,
  ): ReactNode => {
    if (!manuscript) return;
    if (isManuscript(root)) {
      return (
        <ul>
          {root.childrenIds.map((childId) => {
            const [kind, rawId] = childId.split(":");
            const id = Number(rawId);
            const isExpanded = expandedKeys.has(childId);

            if (kind === "part") {
              const part = manuscript.parts[id];
              if (!part) return null;
              return (
                <li key={childId} ref={registerNodeRef(childId)}>
                  <div>
                    <SidebarManuscriptHead
                      icon={Layers}
                      title={part.title}
                      id={part.id}
                      type="part"
                      level={level}
                      isExpandable
                      isExpanded={isExpanded}
                      onToggle={() => {
                        toggleExpanded(childId);
                      }}
                      isActive={activeNode === childId}
                      setActive={() => setActiveNode(childId)}
                    />
                    {isExpanded &&
                      renderManuscriptTree(manuscript, part, level + 1)}
                  </div>
                </li>
              );
            }

            const chapter = manuscript.chapters[id];
            if (!chapter) return null;

            return (
              <li key={childId} ref={registerNodeRef(childId)}>
                <div>
                  <SidebarManuscriptHead
                    icon={Bookmark}
                    title={chapter.title}
                    id={chapter.id}
                    type="chapter"
                    level={level}
                    isExpandable
                    isExpanded={isExpanded}
                    onToggle={() => toggleExpanded(childId)}
                    isActive={activeNode === childId}
                    setActive={() => setActiveNode(childId)}
                  />

                  {isExpanded &&
                    renderManuscriptTree(manuscript, chapter, level + 1)}
                </div>
              </li>
            );
          })}
        </ul>
      );
    }
    if (isPart(root)) {
      return (
        <ul>
          {root.chapterIds.map((chapterId) => {
            const chapter = manuscript.chapters[chapterId];

            if (!chapter) return null;
            const nodeKey = `chapter:${chapterId}`;
            const isExpanded = expandedKeys.has(nodeKey);
            return (
              <li key={chapterId} ref={registerNodeRef(nodeKey)}>
                <div>
                  <SidebarManuscriptHead
                    icon={Bookmark}
                    title={chapter.title}
                    id={chapter.id}
                    type="chapter"
                    level={level}
                    isExpandable
                    isExpanded={isExpanded}
                    onToggle={() => toggleExpanded(nodeKey)}
                    isActive={activeNode === nodeKey}
                    setActive={() => setActiveNode(nodeKey)}
                  />
                  {isExpanded &&
                    renderManuscriptTree(manuscript, chapter, level + 1)}
                </div>
              </li>
            );
          })}
        </ul>
      );
    }
    if (isChapter(root)) {
      return (
        <ul>
          {root.sceneIds.map((sceneId) => {
            const scene = manuscript.scenes[sceneId];
            if (!scene) return null;
            const nodeKey = `scene:${sceneId}`;

            return (
              <li key={sceneId} ref={registerNodeRef(nodeKey)}>
                <SidebarManuscriptHead
                  icon={ScrollText}
                  title={scene.title}
                  id={scene.id}
                  type="scene"
                  level={level}
                  isActive={activeNode === nodeKey}
                  setActive={() => setActiveNode(nodeKey)}
                />
              </li>
            );
          })}
        </ul>
      );
    }
  };
  return (
    <div>
      <LeftSidebarTitle
        title="Manuscript"
        isExpanded={manuscriptExpanded}
        setIsExpanded={setManuscriptExpanded}
      />
      {manuscriptExpanded &&
        manuscript &&
        renderManuscriptTree(manuscript, manuscript, 1)}
    </div>
  );
}
