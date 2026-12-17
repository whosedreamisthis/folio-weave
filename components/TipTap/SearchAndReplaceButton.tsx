"use client";
import { Search } from "lucide-react";

export default function SearchAndReplaceButton({
  onToggle,
  isOpen,
  ...props
}: {
  onToggle: () => void;
  isOpen: boolean;
}) {
  return (
    <button onClick={onToggle} {...props}>
      <Search
        size={20}
        className={`${isOpen ? "text-slate-900" : "text-slate-500"}`}
      />
    </button>
  );
}
