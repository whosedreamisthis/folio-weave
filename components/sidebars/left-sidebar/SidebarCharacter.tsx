import React from "react";
import { User } from "lucide-react";
import useManuscriptStore from "@/store/manuscriptStore";
import { createNodeUrl } from "@/lib/manuscriptUtils";
import { useRouter } from "next/navigation";

interface SidebarCharacterProps {
  name: string;
  id: number;
  // isActive:
}
export default function SidebarCharacter({ name, id }: SidebarCharacterProps) {
  const activeNode = useManuscriptStore((state) => state.activeNode);
  const setActiveNode = useManuscriptStore((state) => state.setActiveNode);
  const projectId = useManuscriptStore((state) => state.projectId);

  const router = useRouter();

  const isActive = `character:${id}` === activeNode;

  const handleClick = () => {
    setActiveNode(`character:${id}`);
    const url = createNodeUrl("character", id, projectId);
    router.replace(url);
  };
  return (
    <li>
      <div
        className={`flex items-center text-sm gap-2 cursor-pointer py-2 rounded-md
          ${isActive ? "text-white bg-primary" : "text-black bg-secondary/50"}`}
        onClick={handleClick}
      >
        <User size={16} />
        {name}
      </div>
    </li>
  );
}
