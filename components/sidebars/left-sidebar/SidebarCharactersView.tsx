"use client";
import { useCallback, useMemo, useState } from "react";
import LeftSidebarTitle from "./LeftSidebarTitle";
import { Character } from "@/types/character";
import { CharacterGroup, Gender } from "@/lib/generated/prisma/enums";
import { Plus, Users } from "lucide-react";
import useManuscriptStore from "@/store/manuscriptStore";
import SidebarCharacter from "./SidebarCharacter";
import SidebarCharacterTitle from "./SidebarCharacterTitle";

export default function SidebarCharactersView({
  characters,
}: {
  characters: Record<number, Character>;
}) {
  const [charactersExpanded, setCharactersExpanded] = useState<boolean>(true);

  const [mainCharacters, supportingCharacters] = useMemo(() => {
    const mainCharacters = [];
    const supportingCharacters = [];
    for (const character of Object.values(characters)) {
      if (character.group === CharacterGroup.main) {
        mainCharacters.push(character);
      } else {
        supportingCharacters.push(character);
      }
    }
    return [mainCharacters, supportingCharacters];
  }, [characters]);

  return (
    <div className="flex flex-col justify-center items-left gap-2">
      <LeftSidebarTitle
        title="Characters"
        setIsExpanded={setCharactersExpanded}
        isExpanded={charactersExpanded}
      />
      <div className="text-slate-900">
        <div className="flex flex-col ">
          <SidebarCharacterTitle group={CharacterGroup.main} />
          <ul className="ml-6">
            {mainCharacters.map((character: Character) => (
              <SidebarCharacter
                key={character.id}
                name={character.name}
                id={character.id}
              />
            ))}
          </ul>
        </div>
        <div className="flex flex-col">
          <SidebarCharacterTitle group={CharacterGroup.support} />

          <ul className="ml-6 flex flex-col">
            {supportingCharacters.map((character: Character) => (
              <SidebarCharacter
                key={character.id}
                name={character.name}
                id={character.id}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
