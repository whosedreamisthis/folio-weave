"use client";
import { type ReactNode, useEffect, useState } from "react";
import { Manuscript, Chapter, Part } from "@/types/manuscript";
import { isManuscript, isChapter, isPart } from "@/lib/manuscriptUtils";
import LeftSidebarTitle from "../left-sidebar/LeftSidebarTitle";
import { initialManuscriptStore } from "@/data/manuscript";
import { Bookmark, Layers, ScrollText } from "lucide-react";
import ManuscriptHead from "./ManuscriptHead";

export default function ManuscriptView() {
  const [activeManuscriptNode, setActiveManuscriptNode] = useState<string>("");
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(() => {
    const keys = new Set<string>();
    for (const partId of Object.keys(initialManuscriptStore.parts)) {
      keys.add(`part:${partId}`);
    }
    for (const chapterId of Object.keys(initialManuscriptStore.chapters)) {
      keys.add(`chapter:${chapterId}`);
    }
    return keys;
  });

  const toggleExpanded = (key: string) => {
    console.log("TOGGLE", key);
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        console.log("delete toggleExpanded", key);
        next.delete(key);
      } else {
        next.add(key);
        console.log("add toggleExpanded", key);
      }
      return next;
    });
  };
  const [manuscriptExpanded, setManuscriptExpanded] = useState<boolean>(true);

  useEffect(() => {
    const root = initialManuscriptStore.manuscript;
    const firstChild =
      root.childrenIds && root.childrenIds.length > 0
        ? root.childrenIds[0]
        : "";
    setActiveManuscriptNode(firstChild);
  }, []);
  const renderManuscriptTree = (
    root: Manuscript | Chapter | Part,
    level: number,
  ): ReactNode => {
    if (isManuscript(root)) {
      return (
        <ul>
          {root.childrenIds.map((childId) => {
            const [kind, rawId] = childId.split(":");
            const id = Number(rawId);
            const isExpanded = expandedKeys.has(childId);

            if (kind === "part") {
              const part = initialManuscriptStore.parts[id];
              if (!part) return null;
              return (
                <li key={childId}>
                  <div>
                    <ManuscriptHead
                      icon={Layers}
                      title={part.title}
                      level={level}
                      isExpandable
                      isExpanded={isExpanded}
                      onToggle={() => {
                        toggleExpanded(childId);
                      }}
                      isActive={activeManuscriptNode === childId}
                      setActive={() => setActiveManuscriptNode(childId)}
                    />
                    {isExpanded && renderManuscriptTree(part, level + 1)}
                  </div>
                </li>
              );
            }

            const chapter = initialManuscriptStore.chapters[id];
            if (!chapter) return null;

            return (
              <li key={childId}>
                <div>
                  <ManuscriptHead
                    icon={Bookmark}
                    title={chapter.title}
                    level={level}
                    isExpandable
                    isExpanded={isExpanded}
                    onToggle={() => toggleExpanded(childId)}
                    isActive={activeManuscriptNode === childId}
                    setActive={() => setActiveManuscriptNode(childId)}
                  />

                  {isExpanded && renderManuscriptTree(chapter, level + 1)}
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
            const chapter = initialManuscriptStore.chapters[chapterId];

            if (!chapter) return null;
            const nodeKey = `chapter:${chapterId}`;
            const isExpanded = expandedKeys.has(nodeKey);
            return (
              <li key={chapterId}>
                <div>
                  <ManuscriptHead
                    icon={Bookmark}
                    title={chapter.title}
                    level={level}
                    isExpandable
                    isExpanded={isExpanded}
                    onToggle={() => toggleExpanded(nodeKey)}
                    isActive={activeManuscriptNode === nodeKey}
                    setActive={() => setActiveManuscriptNode(nodeKey)}
                  />
                  {isExpanded && renderManuscriptTree(chapter, level + 1)}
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
            const scene = initialManuscriptStore.scenes[sceneId];
            if (!scene) return null;
            const nodeKey = `scene:${sceneId}`;

            return (
              <li key={sceneId}>
                <ManuscriptHead
                  icon={ScrollText}
                  title={scene.title}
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
        renderManuscriptTree(initialManuscriptStore.manuscript, 1)}
    </div>
  );
}
