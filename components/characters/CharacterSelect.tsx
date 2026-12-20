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

type SelectOption<T extends string> = {
  value: T;
  label: string;
};

type CharacterSelectProps<T extends string> = {
  options: SelectOption<T>[];
  label: string;
  defaultValue: T;
  onUpdate: (value: T | null) => void;
  //   value?: T;
  //   onValueChange: (value: T) => void;
  //   placeholder?: string;
  //   disabled?: boolean;
  //   className?: string;
};

export function CharacterSelect<T extends string>({
  options,
  label,
  defaultValue,
  onUpdate,
}: CharacterSelectProps<T>) {
  const [value, setValue] = useState<T | null>(defaultValue);

  return (
    <div className="w-full text-sm">
      <label>{label}</label>
      <Select
        items={options}
        defaultValue={defaultValue}
        value={value}
        onValueChange={(nextValue: T | null) => {
          setValue(nextValue);
          onUpdate(nextValue);
        }}
      >
        <SelectTrigger className="w-full min-w-25 max-w-full border-slate-900 p-4.5">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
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
