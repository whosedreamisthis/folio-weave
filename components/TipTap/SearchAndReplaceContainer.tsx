"use client";

import { useState } from "react";

import { SearchAndReplaceButton } from "@/components/tiptap-ui/search-and-replace";

export default function SearchAndReplaceContainer({ editor }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="">
      <SearchAndReplaceButton
        editor={editor}
        tabIndex={0}
        aria-expanded={isSearchOpen}
        data-active-state={isSearchOpen ? "on" : "off"}
        data-size="large"
        onClick={() => setIsSearchOpen((current) => !current)}
      />
    </div>
  );
}
