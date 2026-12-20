"use client";

import { useEffect, useRef, useState } from "react";
import { useEditor, EditorContent, EditorContext } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { FindAndReplace } from "@tiptap/extension-find-and-replace";

import { saveSceneText } from "@/actions/scene-actions";
import type { Scene } from "@/types/manuscript";
import "./TipTap.css";
import { useManuscriptEditor } from "@/context/EditorContext";
import { TextStyle, FontSize } from "@tiptap/extension-text-style";
import useManuscriptStore from "@/store/manuscriptStore";

const Tiptap = ({ scene }: { scene: Scene }) => {
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestTextRef = useRef(scene.text);
  const lastSavedRef = useRef(scene.text);
  const { setEditor, fontSize } = useManuscriptEditor();
  const setManuscript = useManuscriptStore((state) => state.setManuscript);
  const manuscript = useManuscriptStore((state) => state.manuscript);
  const prevSceneIdRef = useRef<string | number | null>(scene.id);

  const flushSave = async (html: string) => {
    if (!manuscript || html === lastSavedRef.current) return;
    setStatus("saving");
    await saveSceneText(scene.id, html, manuscript.id);
    setManuscript((prev) => {
      if (!prev) return prev;
      const target = prev.scenes[scene.id];
      if (!target) return prev;

      return {
        ...prev,
        scenes: {
          ...prev.scenes,
          [scene.id]: {
            ...target,
            text: html,
          },
        },
      };
    });

    lastSavedRef.current = html;
    setStatus("saved");
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      FindAndReplace.configure({ injectCSS: false }),
      TextStyle,
      // FontSize,
    ],
    content: scene.text,
    // Don't render immediately on the server to avoid SSR issues
    immediatelyRender: false,
    onUpdate: ({ editor: e }) => {
      const html = e.getHTML();
      latestTextRef.current = html;
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => void flushSave(html), 1000);
    },
    onBlur: () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      void flushSave(latestTextRef.current);
    },
  });
  useEffect(() => {
    if (editor) {
      setEditor(editor);
    }

    return () => setEditor(null);
  }, [editor, setEditor]);

  useEffect(() => {
    if (!editor) return;
    if (prevSceneIdRef.current !== scene.id) {
      prevSceneIdRef.current = scene.id;
      latestTextRef.current = scene.text;
      lastSavedRef.current = scene.text;
      editor
        .chain()
        .command(({ tr }) => {
          tr.setMeta("addToHistory", false);
          return true;
        })
        .setContent(scene.text, { emitUpdate: false })
        .run();
    }
  }, [scene.id, scene.text, editor]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <EditorContext.Provider value={{ editor }}>
      <div
        style={
          {
            fontSize: `${fontSize}px`,
            // fontSize: "50px",
            "--editor-font-size": `${fontSize}px`,
          } as React.CSSProperties
        }
      >
        <EditorContent editor={editor} role="presentation" />
      </div>
    </EditorContext.Provider>
  );
};

export default Tiptap;
