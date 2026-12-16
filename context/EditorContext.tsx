"use client";
import { Editor } from "@tiptap/react";
import { useContext, createContext, useState, ReactNode } from "react";

type EditorContextType = {
  editor: Editor | null;
  setEditor: (editor: Editor | null) => void;
  isSearchPanelOpen: boolean;
  setIsSearchPanelOpen: (isOpen: boolean) => void;
};

const EditorContext = createContext<EditorContextType>({
  editor: null,
  setEditor: () => {},
  isSearchPanelOpen: false,
  setIsSearchPanelOpen: (isOpen: boolean) => {},
});

export default function EditorProvider({ children }: { children: ReactNode }) {
  const [editor, setEditor] = useState<Editor | null>(null);
  const [isSearchPanelOpen, setIsSearchPanelOpen] = useState(false);
  return (
    <EditorContext.Provider
      value={{ editor, setEditor, isSearchPanelOpen, setIsSearchPanelOpen }}
    >
      {children}
    </EditorContext.Provider>
  );
}

export const useManuscriptEditor = () => {
  const context = useContext(EditorContext);

  if (!context) {
    throw new Error(
      "useManuscriptEditor must be used within an EditorProvider",
    );
  }
  return context;
};
