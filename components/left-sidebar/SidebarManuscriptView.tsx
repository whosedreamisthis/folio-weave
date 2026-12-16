"use client";
import { type ReactNode, useEffect, useState } from "react";
import { Manuscript, Chapter, Part, Scene } from "@/types/manuscript";
import { isManuscript, isChapter, isPart } from "@/lib/manuscriptUtils";
import LeftSidebarTitle from "./LeftSidebarTitle";
import { Bookmark, Layers, ScrollText } from "lucide-react";
import SidebarManuscriptHead from "./SidebarManuscriptHead";

export default function SidebarManuscriptView({
  manuscript,
  firstScene,
}: {
  manuscript: Manuscript | null | undefined;
  firstScene: Scene | null;
}) {
  const [activeManuscriptNode, setActiveManuscriptNode] = useState<string>("");
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set());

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
      if (firstScene) {
        const nodeKey = `scene:${firstScene.id}`;
        setActiveManuscriptNode(nodeKey);
      } else {
        const firstChild =
          root && root.childrenIds && root.childrenIds.length > 0
            ? root.childrenIds[0]
            : "";
        setActiveManuscriptNode(firstChild);
      }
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
                <li key={childId}>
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
                      isActive={activeManuscriptNode === childId}
                      setActive={() => setActiveManuscriptNode(childId)}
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
              <li key={childId}>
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
                    isActive={activeManuscriptNode === childId}
                    setActive={() => setActiveManuscriptNode(childId)}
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
              <li key={chapterId}>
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
                    isActive={activeManuscriptNode === nodeKey}
                    setActive={() => setActiveManuscriptNode(nodeKey)}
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
              <li key={sceneId}>
                <SidebarManuscriptHead
                  icon={ScrollText}
                  title={scene.title}
                  id={scene.id}
                  type="scene"
                  level={level}
                  isActive={activeManuscriptNode === nodeKey}
                  setActive={() => setActiveManuscriptNode(nodeKey)}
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
