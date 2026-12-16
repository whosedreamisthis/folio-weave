"use client";
import { Search } from "lucide-react";

export default function SearchAndReplaceButton({
  onToggle,
  isOpen,
}: {
  onToggle: () => void;
  isOpen: boolean;
}) {
  return (
    <div onClick={onToggle}>
      <Search
        size={20}
        className={`${isOpen ? "text-slate-900" : "text-slate-500"}`}
      />
    </div>
  );
}
