import React from "react";
import Searchbar from "../../Searchbar";
import SidebarManuscriptView from "./SidebarManuscriptView";
import Structure from "../../structure/Structure";
import Plots from "../../plots/Plots";
import Places from "../../places/Places";
import Characters from "../../characters/Characters";
import Research from "../../research/Research";
import { getProjectById } from "@/actions/project-actions";
import { getManuscriptWithFirstScene } from "@/lib/manuscript-server";

export default async function LeftSidebar({
  projectId,
}: {
  projectId: string;
}) {
  const { manuscript, firstScene } =
    await getManuscriptWithFirstScene(projectId);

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
    { title: "Characters", component: <Characters /> },
    { title: "Research", component: <Research /> },

    // "Utilities",
  ];
  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
      <div className="w-[300px] bg-secondary/50 flex flex-col gap-3">
        <Searchbar />
        <ul className="flex flex-col m-5 gap-4">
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
