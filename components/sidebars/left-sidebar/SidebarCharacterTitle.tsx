"use client";
import { createCharacter } from "@/actions/character-actions";
import { CharacterGroup, Gender } from "@/lib/character-enums";
import useManuscriptStore from "@/store/manuscriptStore";
import { Character } from "@/types/character";
import { Users, Plus } from "lucide-react";
import { useTransition } from "react";
const SidebarCharacterTitle = ({ group }: { group: CharacterGroup }) => {
  const projectId = useManuscriptStore((state) => state.projectId);
  const setCharacters = useManuscriptStore((state) => state.setCharacters);
  const characters = useManuscriptStore((state) => state.characters);
  const [isPending, startTransition] = useTransition();

  function createCharacterHandler() {
    startTransition(async () => {
      const newCharacter = await createCharacter(projectId, group);
      console.log(newCharacter);
      setCharacters({ ...characters, [newCharacter.id]: newCharacter });
    });
  }
  return (
    <div className="flex justify-between items-center">
      <div className="flex gap-2 mb-1">
        <Users size={16} />
        <span className="text-sm">
          {group === CharacterGroup.main
            ? "Main Characters"
            : "Supporting Characters"}
        </span>
      </div>

      <button onClick={() => createCharacterHandler()}>
        <Plus size={14} className="mb-1 cursor-pointer" />
      </button>
    </div>
  );
};

export default SidebarCharacterTitle;
