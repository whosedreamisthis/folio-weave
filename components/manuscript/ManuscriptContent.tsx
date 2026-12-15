import {
  isManuscript,
  isChapter,
  isPart,
  findFirstScene,
} from "@/lib/manuscriptUtils";
import { Scene, Manuscript, Part, Chapter } from "@/types/manuscript";

export default function ManuscriptContent({
  manuscript,
  firstScene,
}: {
  manuscript: Manuscript | null;
  firstScene: Scene | null;
}) {
  console.log("first scene", firstScene?.title);

  return <div>{firstScene?.title}here</div>;
}
