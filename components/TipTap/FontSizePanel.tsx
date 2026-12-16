"use client";
import { useState } from "react";
import { Editor } from "@tiptap/react";
import { Check } from "lucide-react";

const fontSizes = [10, 12, 14, 16, 18, 20];
export default function FontSizePanel({ editor }: { editor: Editor | null }) {
  const [currentFontSizeIndex, setCurrentFontSizeIndex] = useState(2);
  return (
    <div className="sticky bg-white border px-2  rounded-md">
      <ul className="flex flex-col gap-1.5">
        {fontSizes.map((size, index) => {
          return (
            <li
              key={index}
              className="text-sm flex justify-between items-center gap-10"
              onClick={(e) => {
                e.stopPropagation();
                console.log(
                  "Setting font size",
                  `${fontSizes[currentFontSizeIndex]}px`,
                );
                setCurrentFontSizeIndex(index);
                editor
                  ?.chain()
                  // .focus()
                  .setFontSize(`${fontSizes[index]}px`)

                  .run();
              }}
            >
              <p>{size} pt</p>
              {currentFontSizeIndex === index && <Check size={14} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
