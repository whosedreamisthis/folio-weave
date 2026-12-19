import {
  SceneStatus,
  type SceneStatus as SceneStatusType,
} from "@/lib/generated/prisma/enums";

export { SceneStatus };
export type { SceneStatusType };

export const sceneStatusLabels = {
  [SceneStatus.draft]: "Draft",
  [SceneStatus.revised]: "Revised",
  [SceneStatus.final]: "Final",
} as const satisfies Record<SceneStatusType, string>;

export function toSelectOptions<T extends string>(
  labels: Record<T, string>,
): Array<{ value: T; label: string }> {
  return (Object.entries(labels) as Array<[T, string]>).map(
    ([value, label]) => ({ value, label }),
  );
}

export const sceneStatusOptions = toSelectOptions(sceneStatusLabels);
