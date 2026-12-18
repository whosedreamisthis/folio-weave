"use client";
import { useState } from "react";
import LeftSidebarTitle from "../sidebars/left-sidebar/LeftSidebarTitle";

export default function CharactersView() {
  const [charactersExpanded, setCharactersExpanded] = useState<boolean>(true);

  return (
    <div>
      <LeftSidebarTitle title="Characters" />
    </div>
  );
}
