"use client";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

type CharacterSelectProps = {
  options: Array<{ value: string; label: string }>;
  label: string;
  defaultValue: string;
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
  defaultValue,
  onUpdate,
}: CharacterSelectProps) {
  const [value, setValue] = useState<string | null>(defaultValue);

  return (
    <div className="text-sm">
      <label>{label}</label>
      <Select
        items={options}
        defaultValue={defaultValue}
        value={value}
        onValueChange={(nextValue: string | null) => {
          setValue(nextValue);
          onUpdate(nextValue);
        }}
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
