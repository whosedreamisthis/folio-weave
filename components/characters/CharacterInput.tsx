"use client";
import { useState } from "react";

interface CharacterInputProps {
  label: string;
  text: string;
  type?: "text" | "number";
  className?: string;
  onUpdate: (text: string) => void;
}
export default function CharacterInput({
  label,
  text,
  type = "text",
  className = "",
  onUpdate,
}: CharacterInputProps) {
  const [input, setInput] = useState(text);
  return (
    <div className="w-full flex flex-col text-sm">
      <label>{label}</label>
      <input
        type={type}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onBlur={() => onUpdate(input)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            setInput(text);
            return;
          }
          if (e.key === "Enter" && !e.nativeEvent.isComposing) {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
        className={`border rounded-md p-2 border-slate-600 ${className}`}
      />
    </div>
  );
}
