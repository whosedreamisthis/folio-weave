"use client";
import { Editor } from "@tiptap/react";
import { useContext, createContext, useState, ReactNode } from "react";

type EditorContextType = {
  editor: Editor | null;
  setEditor: (editor: Editor | null) => void;
};

const EditorContext = createContext<EditorContextType>({
  editor: null,
  setEditor: () => {},
});

export default function EditorProvider({ children }: { children: ReactNode }) {
  const [editor, setEditor] = useState<Editor | null>(null);
  return (
    <EditorContext.Provider value={{ editor, setEditor }}>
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
