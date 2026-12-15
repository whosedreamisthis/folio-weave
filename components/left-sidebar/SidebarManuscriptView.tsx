"use client";
import { type ReactNode, useEffect, useState } from "react";
import { Manuscript, Chapter, Part, ManuscriptStore } from "@/types/manuscript";
import { isManuscript, isChapter, isPart } from "@/lib/manuscriptUtils";
import LeftSidebarTitle from "./LeftSidebarTitle";
import { initialManuscriptStore } from "@/data/manuscript";
import { Bookmark, Layers, ScrollText } from "lucide-react";
import SidebarManuscriptHead from "./SidebarManuscriptHead";
import { loadManuscriptStore, seedInitialManuscriptIfEmpty } from "@/lib/db";

export default function ManuscriptView() {
  const [activeManuscriptNode, setActiveManuscriptNode] = useState<string>("");
  const [manuscriptStore, setManuscriptStore] =
    useState<ManuscriptStore | null>(null);
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set());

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
    async function setup() {
      await seedInitialManuscriptIfEmpty(initialManuscriptStore);

      const mStore = await loadManuscriptStore();
      const root = mStore?.manuscript;
      const firstChild =
        root && root.childrenIds && root.childrenIds.length > 0
          ? root.childrenIds[0]
          : "";
      setActiveManuscriptNode(firstChild);
      setManuscriptStore(mStore);

      const keys = new Set<string>();
      if (mStore) {
        for (const partId of Object.keys(mStore.parts)) {
          keys.add(`part:${partId}`);
        }
        for (const chapterId of Object.keys(mStore.chapters)) {
          keys.add(`chapter:${chapterId}`);
        }
        setExpandedKeys(keys);
      }
    }
    setup();
  }, []);
  const renderManuscriptTree = (
    root: Manuscript | Chapter | Part,
    level: number,
  ): ReactNode => {
    if (!manuscriptStore) return;
    if (isManuscript(root)) {
      return (
        <ul>
          {root.childrenIds.map((childId) => {
            const [kind, rawId] = childId.split(":");
            const id = Number(rawId);
            const isExpanded = expandedKeys.has(childId);

            if (kind === "part") {
              const part = manuscriptStore.parts[id];
              if (!part) return null;
              return (
                <li key={childId}>
                  <div>
                    <SidebarManuscriptHead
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

            const chapter = manuscriptStore.chapters[id];
            if (!chapter) return null;

            return (
              <li key={childId}>
                <div>
                  <SidebarManuscriptHead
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
            const chapter = manuscriptStore.chapters[chapterId];

            if (!chapter) return null;
            const nodeKey = `chapter:${chapterId}`;
            const isExpanded = expandedKeys.has(nodeKey);
            return (
              <li key={chapterId}>
                <div>
                  <SidebarManuscriptHead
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
            const scene = manuscriptStore.scenes[sceneId];
            if (!scene) return null;
            const nodeKey = `scene:${sceneId}`;

            return (
              <li key={sceneId}>
                <SidebarManuscriptHead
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
        manuscriptStore &&
        renderManuscriptTree(manuscriptStore.manuscript, 1)}
    </div>
  );
}
