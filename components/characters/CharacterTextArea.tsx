"use client";
import { useState } from "react";

interface CharacterTextAreaProps {
  label: string;
  text: string;
  onUpdate: (text: string) => void;
}
export default function CharacterTextArea({
  label,
  text,
  onUpdate,
}: CharacterTextAreaProps) {
  const [input, setInput] = useState(text);
  return (
    <div className="flex flex-col text-sm">
      <label>{label}</label>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onBlur={() => onUpdate(input)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            setInput(text);
            return;
          }
        }}
        className="border rounded-md p-2 border-slate-600 field-sizing-content resize-none overflow-hidden"
      />
    </div>
  );
}
