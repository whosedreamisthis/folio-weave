import { Dices } from "lucide-react";
import React from "react";

export default function GenerateNameButton() {
  return (
    <div className="mt-4 shrink-0">
      <button className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 text-sm bg-primary text-white rounded-md px-3 py-2">
        <Dices />
        Generate name
      </button>
    </div>
  );
}
