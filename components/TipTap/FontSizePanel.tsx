"use client";
import { useState } from "react";
import { Editor } from "@tiptap/react";
import { Check } from "lucide-react";

const fontSizes = [
  { pt: 10, px: "13.33px" },
  { pt: 12, px: "16px" },
  { pt: 14, px: "18.67px" },
  { pt: 16, px: "21.33px" },
  { pt: 18, px: "24px" },
  { pt: 20, px: "26.67px" },
];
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

                setCurrentFontSizeIndex(index);
                editor
                  ?.chain()
                  // .focus()
                  .setFontSize(`${fontSizes[index].px}`)

                  .run();
              }}
            >
              <p>{size.pt} pt</p>
              {currentFontSizeIndex === index && <Check size={14} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
