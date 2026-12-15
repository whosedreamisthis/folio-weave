import type { ReactNode } from "react";
import { Manuscript, Chapter, Part } from "@/types/manuscript";
import { isManuscript, isChapter, isPart } from "@/lib/manuscriptUtils";
import LeftSidebarTitle from "../left-sidebar/LeftSidebarTitle";
import { initialManuscriptStore } from "@/data/manuscript";
import { Bookmark, Layers, ScrollText } from "lucide-react";
import ManuscriptHead from "./ManuscriptHead";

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
                  />
                  {renderManuscriptTree(part, level + 1)}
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
                />

                {renderManuscriptTree(chapter, level + 1)}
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
          return (
            <li key={chapterId}>
              <div>
                <ManuscriptHead
                  icon={Bookmark}
                  title={chapter.title}
                  level={level}
                />
                {renderManuscriptTree(chapter, level + 1)}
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
          return (
            <li key={sceneId}>
              <ManuscriptHead
                icon={ScrollText}
                title={scene.title}
                level={level}
              />
            </li>
          );
        })}
      </ul>
    );
  }
};

export default function ManuscriptView() {
  return (
    <div>
      <LeftSidebarTitle title="Manuscript" />
      {renderManuscriptTree(initialManuscriptStore.manuscript, 1)}
    </div>
  );
}
