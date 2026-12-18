// export type CharacterGroup = "main" | "support";

// export type Gender =
//   | "any"
//   | "female"
//   | "male"
//   | "transWoman"
//   | "transMan"
//   | "genderFluid"
//   | "nonBinary"
//   | "genderless";
import type { CharacterGroup, Gender } from "@/lib/generated/prisma/enums";

export type Character = {
  id: number;
  projectId: string;
  name: string;
  gender: Gender;
  age: number;
  location: string;
  group: CharacterGroup;
  role: string;
  occupation: string;
  goal: string;
  appearance: string;
  personality: string;
  habits: string;
  background: string;
  internalConflicts: string;
  externalConflicts: string;
};
export type CharactersByGroup = Record<CharacterGroup, Character[]>;
