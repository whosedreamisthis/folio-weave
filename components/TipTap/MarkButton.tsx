import { useMark } from "@/components/tiptap-ui/mark-button";
import { parseShortcutKeys } from "@/lib/tiptap-utils";
import { Badge } from "@/components/tiptap-ui-primitive/badge";
import { Editor } from "@tiptap/react";
import { LetterB, Italic } from "lucide-react";

interface MarkButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  editor: Editor | null;
  type: "bold" | "italic";
}

export default function MarkButton({
  editor,
  type,
  ...props
}: MarkButtonProps) {
  const {
    isVisible,
    isActive,
    canToggle,
    handleMark,
    label,
    shortcutKeys,
    Icon,
  } = useMark({
    editor: editor,
    type: type,
    // hideWhenUnavailable: true,
    onToggled: () => console.log("Mark toggled!"),
  });

  if (!isVisible) return null;

  return (
    <button
      onClick={handleMark}
      {...props}
      // disabled={!canToggle}
      // aria-label={label}
      // aria-pressed={isActive}
    >
      {type === "bold" && (
        <LetterB
          size={20}
          className={`${isActive ? "text-black" : "text-slate-400"}`}
        />
      )}
      {type === "italic" && (
        <Italic
          size={20}
          className={`${isActive ? "text-black" : "text-slate-400"}`}
        />
      )}
    </button>
  );
}
