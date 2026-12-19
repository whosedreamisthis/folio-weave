import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CharacterGroup } from "@/lib/generated/prisma/enums";

type CharacterSelectProps = {
  options: Array<{ value: string; label: string }>;
  label: string;
  onUpdate: (value: string | null) => void;
  //   value?: T;
  //   onValueChange: (value: T) => void;
  //   placeholder?: string;
  //   disabled?: boolean;
  //   className?: string;
};

export function CharacterSelect({
  options,
  label,
  onUpdate,
}: CharacterSelectProps) {
  return (
    <div className="text-sm">
      <label>{label}</label>
      <Select
        items={options}
        defaultValue={options[0].value}
        onValueChange={onUpdate}
      >
        <SelectTrigger className="w-full max-w-48 border-slate-900">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
