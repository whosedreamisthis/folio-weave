"use client";
import { Character } from "@/types/character";
import React, { useTransition } from "react";
import CharacterInput from "./CharacterInput";
import { updateCharacter } from "@/actions/character-actions";
import CharacterTextArea from "./CharacterTextArea";
import { CharacterSelect } from "./CharacterSelect";
import { genderOptions, characterGroupOptions } from "@/lib/character-enums";

import type { CharacterGroup, Gender } from "@/lib/generated/prisma/enums";
import GenerateNameButton from "./GenerateNameButton";
import useManuscriptStore from "@/store/manuscriptStore";

type CharacterEnumFieldMap = {
  group: CharacterGroup;
  gender: Gender;
};
type CharacterEnumField = keyof CharacterEnumFieldMap;

export default function CharacterContent({
  character,
}: {
  character: Character;
}) {
  const [isPending, startTransition] = useTransition();
  const updateCharacterInStore = useManuscriptStore(
    (state) => state.updateCharacterInStore,
  );
  const currentCharacter =
    useManuscriptStore((state) => state.characters[character.id]) ?? character;

  const textUpdateHandler = (text: string, type: string) => {
    applyCharacterUpdate({ [type]: text } as Partial<Character>);
  };

  const enumUpdateHandler = <K extends CharacterEnumField>(
    field: K,
    value: CharacterEnumFieldMap[K],
  ) => {
    applyCharacterUpdate({ [field]: value } as Partial<Character>);
  };
  const generateNameHandler = (name: string) => {
    applyCharacterUpdate({ name });
  };

  const applyCharacterUpdate = (patch: Partial<Character>) => {
    // Optimistic Zustand update so sidebar + inputs reflect it immediately
    updateCharacterInStore(currentCharacter.id, patch);
    console.log("new name", patch);

    startTransition(async () => {
      const updated = await updateCharacter(currentCharacter.id, patch);
      if (updated) {
        updateCharacterInStore(currentCharacter.id, updated);
      }
    });
  };
  return (
    <div className="flex-1 h-full min-h-0 overflow-y-auto custom-scroll">
      <div className="px-4 pt-3 pb-20 flex flex-col gap-4">
        <div className="flex-1 min-w-[12rem] flex-col sm:flex-row flex gap-3">
          <CharacterInput
            key={`${currentCharacter.id}-${currentCharacter.name}`}
            label="Name"
            text={currentCharacter.name}
            onUpdate={(text) => {
              textUpdateHandler(text, "name");
            }}
          />
          <CharacterSelect
            options={genderOptions}
            label="Gender"
            defaultValue={character.gender}
            onUpdate={(value) => {
              if (value !== null) enumUpdateHandler("gender", value);
            }}
          />
          <GenerateNameButton
            onGenerate={generateNameHandler}
            gender={character.gender}
          />
        </div>
        <div className="grid grid-cols-[5rem_1fr_1fr] gap-4">
          {/* <div className="min-w-0"> */}
          <CharacterInput
            label="Age"
            type="number"
            text={String(currentCharacter.age ?? "")}
            onUpdate={(val) => {
              const parsed = val.trim() === "" ? 0 : Number(val);
              if (!Number.isNaN(parsed)) {
                applyCharacterUpdate({ age: parsed });
              }
            }}
            className="max-w-20"
          />
          <CharacterInput
            label="Location"
            text={character.location}
            onUpdate={(text) => {
              textUpdateHandler(text, "location");
            }}
          />
          <CharacterSelect
            options={characterGroupOptions}
            label="Group"
            defaultValue={character.group}
            onUpdate={(value) => {
              if (value !== null) enumUpdateHandler("group", value);
            }}
          />
          {/* </div> */}
        </div>
        <CharacterInput
          label="Role"
          text={character.role}
          onUpdate={(text) => {
            textUpdateHandler(text, "role");
          }}
        />
        <CharacterInput
          label="Occupation"
          text={character.occupation}
          onUpdate={(text) => {
            textUpdateHandler(text, "occupation");
          }}
        />
        <CharacterTextArea
          label="Goal"
          text={character.goal}
          onUpdate={(text) => {
            textUpdateHandler(text, "goal");
          }}
        />
        <CharacterTextArea
          label="Appearance"
          text={character.appearance}
          onUpdate={(text) => {
            textUpdateHandler(text, "appearance");
          }}
        />
        <CharacterTextArea
          label="Personality"
          text={character.personality}
          onUpdate={(text) => {
            textUpdateHandler(text, "personality");
          }}
        />
        <CharacterTextArea
          label="Habits"
          text={character.habits}
          onUpdate={(text) => {
            textUpdateHandler(text, "habits");
          }}
        />
        <CharacterTextArea
          label="Background"
          text={character.background}
          onUpdate={(text) => {
            textUpdateHandler(text, "background");
          }}
        />
        <CharacterTextArea
          label="Internal conflicts"
          text={character.internalConflicts}
          onUpdate={(text) => {
            textUpdateHandler(text, "internalConflicts");
          }}
        />
        <CharacterTextArea
          label="External conflicts"
          text={character.externalConflicts}
          onUpdate={(text) => {
            textUpdateHandler(text, "externalConflicts");
          }}
        />
      </div>
    </div>
  );
}
