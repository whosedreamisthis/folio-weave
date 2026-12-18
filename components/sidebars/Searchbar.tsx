import React from "react";
import { Input } from "../ui/input";
import { Search } from "lucide-react";

export default function Searchbar() {
  return (
    <div className="relative flex items-center m-4 mr-7">
      <span className="absolute left-3 pointer-events-none">
        <Search size={18} className="text-muted-foreground" />
      </span>
      <Input placeholder="Search scenes" className="px-9" />
    </div>
  );
}
