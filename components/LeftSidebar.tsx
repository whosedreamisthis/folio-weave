import React from "react";
import Searchbar from "./Searchbar";
import Manuscript from "./manuscript/Manuscript";

const leftAsideItems = [
  { title: "Manuscript", component: <Manuscript /> },
  // "Structure",
  // "Plots",
  // "Places",
  // "Characters",
  // "Places",
  // "Research",
  // "Utilities",
];
export default function LeftSidebar() {
  return (
    <div className="w-[250px] bg-secondary/50 flex flex-col gap-3">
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
