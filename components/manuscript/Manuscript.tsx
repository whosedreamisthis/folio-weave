"use client";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Manuscript() {
  return (
    <div className="flex items-center justify-start gap-3">
      <ChevronRight size={18} />
      <h2 className="font-semibold">Manuscript</h2>
    </div>
  );
}
