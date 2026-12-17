import { parseShortcutKeys } from "@/lib/tiptap-utils";
import { useUndoRedo } from "../tiptap-ui/undo-redo-button";
import { Badge, Redo, Undo } from "lucide-react";
import { Editor } from "@tiptap/react";

interface UndoRedoButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  editor: Editor | null;
  action: "undo" | "redo";
}

export default function UndoRedoButton({
  editor,
  action,
  ...props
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
      {...props}
      onClick={handleAction}
      disabled={!canExecute}
      aria-label={label}
      className={`${canExecute ? "text-slate-800" : "text-slate-300"} ${canExecute ? "cursor-pointer" : ""} `}
    >
      {action === "undo" ? <Undo size={20} /> : <Redo size={20} />}
    </button>
  );
}
