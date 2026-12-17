"use client";
import { useState } from "react";
import { Editor } from "@tiptap/react";
import { Check } from "lucide-react";
import { useManuscriptEditor } from "@/context/EditorContext";

const fontSizes = [
  { pt: 10, px: 13.33 },
  { pt: 12, px: 16 },
  { pt: 14, px: 18.67 },
  { pt: 16, px: 21.33 },
  { pt: 18, px: 24 },
  { pt: 20, px: 26.67 },
];
export default function FontSizePanel({ editor }: { editor: Editor | null }) {
  const [currentFontSizeIndex, setCurrentFontSizeIndex] = useState(2);
  const { setFontSize } = useManuscriptEditor();
  return (
    <div className="sticky bg-white border px-2  rounded-md">
      <ul className="flex flex-col gap-1.5">
        {fontSizes.map((fontSize, index) => {
          return (
            <li
              key={index}
              className="text-sm flex justify-between items-center gap-10"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentFontSizeIndex(index);
                setFontSize(fontSize.px);
              }}
            >
              <p>{fontSize.pt} pt</p>
              {currentFontSizeIndex === index && <Check size={14} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
