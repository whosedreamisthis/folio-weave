import React from "react";
import Searchbar from "../Searchbar";
import SidebarManuscriptView from "./SidebarManuscriptView";
import Structure from "../../structure/Structure";
import Plots from "../../plots/Plots";
import Places from "../../places/Places";
import SidebarCharactersView from "./SidebarCharactersView";
import Research from "../../research/Research";

import { getProject } from "@/lib/manuscript-server";

export default async function LeftSidebar({
  projectId,
}: {
  projectId: string;
}) {
  const { manuscript, characters, firstScene } = await getProject(projectId);

  const leftAsideItems = [
    {
      title: "Manuscript",
      component: (
        <SidebarManuscriptView
          manuscript={manuscript}
          firstScene={firstScene}
        />
      ),
    },
    { title: "Structure", component: <Structure /> },
    { title: "Plots", component: <Plots /> },
    { title: "Places", component: <Places /> },
    {
      title: "Characters",
      component: <SidebarCharactersView characters={characters} />,
    },
    { title: "Research", component: <Research /> },

    // "Utilities",
  ];
  return (
    <div className="min-h-0 overflow-y-auto mb-20 w-full">
      <div className="bg-secondary/50 flex flex-col gap-3">
        <Searchbar />
        <ul className="flex flex-col ml-4 mr-2 gap-4 mb-10">
          {leftAsideItems.map((item, index) => (
            <li key={index} className="text-primary">
              {item.component}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
