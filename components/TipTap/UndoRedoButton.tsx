import { parseShortcutKeys } from "@/lib/tiptap-utils";
import { useUndoRedo } from "../tiptap-ui/undo-redo-button";
import { Badge, Redo, Undo } from "lucide-react";
import { Editor } from "@tiptap/react";

interface UndoRedoButtonProps {
  editor: Editor | null;
  action: "undo" | "redo";
}

export default function UndoRedoButton({
  editor,
  action,
}: UndoRedoButtonProps) {
  const { isVisible, canExecute, handleAction, label, Icon } = useUndoRedo({
    editor: editor,
    action: action,
    //   hideWhenUnavailable: true,
    onExecuted: () => console.log("Action executed!"),
  });

  if (!isVisible) return null;

  return (
    <button
      onClick={handleAction}
      disabled={!canExecute}
      aria-label={label}
      className={`${canExecute ? "text-slate-800" : "text-slate-300"} ${canExecute ? "cursor-pointer" : "cursor-not-allowed"} `}
    >
      {action === "undo" ? <Undo size={20} /> : <Redo size={20} />}

      {/* {label} */}
      {/* {shortcutKeys && <Badge>{parseShortcutKeys({ shortcutKeys })}</Badge>} */}
    </button>
  );
}
