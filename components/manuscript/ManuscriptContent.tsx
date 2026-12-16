import {
  isManuscript,
  isChapter,
  isPart,
  findFirstScene,
} from "@/lib/manuscriptUtils";
import { Scene, Manuscript, Part, Chapter } from "@/types/manuscript";
import SceneEditor from "./SceneEditor";

export default function ManuscriptContent({
  manuscript,
  firstScene,
  onUpdate,
}: {
  manuscript: Manuscript | null;
  firstScene: Scene | null;
}) {
  console.log("first scene", firstScene?.title);

  return <SceneEditor scene={firstScene} />;
}
