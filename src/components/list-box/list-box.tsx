"use client";

import type { ListBoxProps } from "./list-box.types.ts";
import { List } from "./list.tsx";
import { useSelection } from "./use-selection.ts";

const base = "astra:rounded-content astra:border astra:border-content-border astra:bg-content";

export function ListBox({ multiple, value, defaultValue, onValueChange, className, ...props }: ListBoxProps) {
  const { selected, choose } = useSelection({ multiple, value, defaultValue, onValueChange } as ListBoxProps);

  return (
    <List
      {...props}
      multiple={multiple}
      selected={selected}
      onChoose={choose}
      className={className ? `${base} ${className}` : base}
    />
  );
}
