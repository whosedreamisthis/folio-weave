import { Gender } from "@/lib/character-enums";
import { Dices } from "lucide-react";
import { generateNameByGender } from "@/lib/generate-name";

export default function GenerateNameButton({
  onGenerate,
  gender,
}: {
  onGenerate: (name: string) => void;
  gender: Gender;
}) {
  return (
    <div className="mt-4 shrink-0">
      <button
        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 text-sm bg-primary text-white rounded-md px-3 py-2 hover:bg-primary/90 cursor-pointer"
        onClick={() => {
          onGenerate(generateNameByGender(gender));
        }}
      >
        <Dices />
        Generate name
      </button>
    </div>
  );
}
