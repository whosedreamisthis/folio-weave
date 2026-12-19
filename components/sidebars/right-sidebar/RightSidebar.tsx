import React from "react";
import Searchbar from "../Searchbar";

import Structure from "../../structure/Structure";
import Plots from "../../plots/Plots";
import Places from "../../places/Places";
import Characters from "../left-sidebar/SidebarCharactersView";
import Research from "../../research/Research";

import { getProject } from "@/lib/manuscript-server";

export default async function RightSidebar({
  projectId,
}: {
  projectId: string;
}) {
  const { manuscript, firstScene } = await getProject(projectId);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
      <div className="w-[300px] bg-secondary/50 flex flex-col gap-3">
        right sidebar
      </div>
    </div>
  );
}
