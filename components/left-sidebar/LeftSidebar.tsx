import React from "react";
import Searchbar from "../Searchbar";
import SidebarManuscriptView from "./SidebarManuscriptView";
import Structure from "../structure/Structure";
import Plots from "../plots/Plots";
import Places from "../places/Places";
import Characters from "../characters/Characters";
import Research from "../research/Research";

const leftAsideItems = [
  { title: "Manuscript", component: <SidebarManuscriptView /> },
  { title: "Structure", component: <Structure /> },
  { title: "Plots", component: <Plots /> },
  { title: "Places", component: <Places /> },
  { title: "Characters", component: <Characters /> },
  { title: "Research", component: <Research /> },

  // "Utilities",
];
export default function LeftSidebar() {
  return (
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
  );
}
