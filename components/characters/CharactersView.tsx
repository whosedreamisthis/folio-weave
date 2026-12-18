"use client";
import { useCallback, useMemo, useState } from "react";
import LeftSidebarTitle from "../sidebars/left-sidebar/LeftSidebarTitle";
import { Character } from "@/types/character";
import { CharacterGroup, Gender } from "@/lib/generated/prisma/enums";
import { User, Users } from "lucide-react";

export default function CharactersView({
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
        <div className="flex flex-col gap-2 mb-5">
          <div className="flex gap-2">
            <Users size={16} />
            <span className="text-sm">Main Characters</span>
          </div>
          <ul className="ml-6">
            {mainCharacters.map((character: Character) => (
              <li key={character.id}>
                <div className="flex items-center text-sm gap-2">
                  <User size={16} />
                  {character.name}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <Users size={16} />
            <span className="text-sm">Supporting Characters</span>
          </div>
          <ul className="ml-6 flex flex-col gap-2">
            {supportingCharacters.map((character: Character) => (
              <li key={character.id}>
                <div className="flex items-center text-sm gap-2">
                  <User size={16} />
                  {character.name}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
