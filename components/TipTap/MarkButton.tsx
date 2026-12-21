"use client";
import type { ButtonHTMLAttributes } from "react";
import { Editor, useEditorState } from "@tiptap/react";
import { Bold, Italic } from "lucide-react";

interface MarkButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  editor: Editor | null;
  type: "bold" | "italic";
}

export default function MarkButton({
  editor,
  type,
  className,
  onClick,
  onMouseDown,
  ...props
}: MarkButtonProps) {
  const { isActive, canToggle } = useEditorState({
    editor,
    selector: ({ editor: ed }) => {
      if (!ed) return { isActive: false, canToggle: false };
      return {
        isActive: ed.isActive(type),
        canToggle:
          type === "bold"
            ? ed.can().chain().focus().toggleBold().run()
            : ed.can().chain().focus().toggleItalic().run(),
      };
    },
  }) ?? { isActive: false, canToggle: false };

  if (!editor) return null;

  const handleToggle = () => {
    const chain = editor.chain().focus();
    if (type === "bold") {
      chain.toggleBold().run();
    } else {
      chain.toggleItalic().run();
    }
  };

  return (
    <button
      {...props}
      type="button"
      disabled={!canToggle}
      aria-label={type}
      aria-pressed={isActive}
      className={className}
      onMouseDown={(e) => {
        e.preventDefault();
        onMouseDown?.(e);
      }}
      onClick={(e) => {
        handleToggle();
        onClick?.(e);
      }}
    >
      {type === "bold" ? (
        <Bold
          size={20}
          className={isActive ? "text-black" : "text-slate-400"}
        />
      ) : (
        <Italic
          size={20}
          className={isActive ? "text-black" : "text-slate-400"}
        />
      )}
    </button>
  );
}
