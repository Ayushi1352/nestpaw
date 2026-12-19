"use client";

import type { OptionItem } from "@/types/templates.types";
import { pillClass } from "@/components/ui/classes";

type Props = {
  options: OptionItem[];
  selected: string;
  onSelect: (id: string) => void;
  label: string;
  allLabel?: string;
};

export const FilterPills = ({ options, selected, onSelect, label, allLabel }: Props) => {
  const items = allLabel ? [{ id: "all", label: allLabel }, ...options] : options;
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2 lg:gap-[0.75rem]">
      {items.map((opt) => {
        const active = selected === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(opt.id)}
            className={pillClass(active)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
