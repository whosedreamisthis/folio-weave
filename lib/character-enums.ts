// lib/character-enums.ts
import {
  CharacterGroup,
  Gender,
  type CharacterGroup as CharacterGroupType,
  type Gender as GenderType,
} from "@/lib/generated/prisma/enums";

export { CharacterGroup, Gender };
export type { CharacterGroupType, GenderType };

export const characterGroupLabels = {
  [CharacterGroup.main]: "Main",
  [CharacterGroup.support]: "Supporting",
} as const satisfies Record<CharacterGroupType, string>;

export const genderLabels = {
  [Gender.any]: "Any",
  [Gender.female]: "Female",
  [Gender.male]: "Male",
  [Gender.transWoman]: "Trans Woman",
  [Gender.transMan]: "Trans Man",
  [Gender.genderFluid]: "Gender Fluid",
  [Gender.nonBinary]: "Non-Binary",
  [Gender.genderless]: "Genderless",
} as const satisfies Record<GenderType, string>;

export function toSelectOptions<T extends string>(
  labels: Record<T, string>,
): Array<{ value: T; label: string }> {
  return (Object.entries(labels) as Array<[T, string]>).map(
    ([value, label]) => ({ value, label }),
  );
}

export const characterGroupOptions = toSelectOptions(characterGroupLabels);
export const genderOptions = toSelectOptions(genderLabels);
