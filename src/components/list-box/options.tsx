"use client";

import { type ComponentProps, useEffect } from "react";
import type { ListBoxProps } from "./list-box.types.ts";

type OptionsProps = Omit<ComponentProps<"ul">, "onSelect"> &
  Pick<ListBoxProps, "options" | "size"> & {
    id: string;
    selected: string[];
    /** `value` of the option that the keyboard is at. */
    active: string | null;
    onChoose: (value: string) => void;
  };

const base =
  "astra:flex astra:flex-col astra:overflow-y-auto astra:p-(--astra-list-padding) astra:leading-control astra:text-content-text astra:outline-none";

const option =
  "astra:flex astra:cursor-pointer astra:items-center astra:justify-between astra:gap-control-gap astra:rounded-control " +
  "astra:data-active:outline-(length:--astra-focus-ring-width) astra:data-active:-outline-offset-(--astra-focus-ring-width) astra:data-active:outline-focus-ring " +
  "astra:aria-disabled:cursor-default astra:aria-disabled:opacity-(--astra-disabled-opacity)";

const sizes = {
  small: "astra:px-control-x-sm astra:py-control-y-sm astra:text-control-sm",
  normal: "astra:px-control-x astra:py-control-y astra:text-control",
  large: "astra:px-control-x-lg astra:py-control-y-lg astra:text-control-lg",
};

const colors = {
  normal: "astra:not-aria-disabled:hover:bg-content-hover",
  // Selected options next to each other form one block: only its outer corners are round.
  selected:
    "astra:bg-highlight astra:text-highlight-contrast " +
    "astra:[[aria-selected=true]+&]:rounded-t-none astra:has-[+[aria-selected=true]]:rounded-b-none",
};

/** For `aria-activedescendant`, because the focus itself stays on the list or on an input. */
export function activeOptionId(id: string, { options, active }: Pick<OptionsProps, "options" | "active">) {
  const index = options.findIndex((option) => option.value === active);
  return index < 0 ? undefined : `${id}-${index}`;
}

/** The list without keyboard control, which depends on where the focus is. */
export function Options({ id, options, selected, active, size, onChoose, className, ...props }: OptionsProps) {
  const activeId = activeOptionId(id, { options, active });

  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  return (
    <ul role="listbox" {...props} id={id} className={className ? `${base} ${className}` : base}>
      {options.map(({ value, label, disabled }, index) => {
        const isSelected = selected.includes(value);
        return (
          <li
            key={value}
            id={`${id}-${index}`}
            role="option"
            aria-selected={isSelected}
            aria-disabled={disabled}
            data-active={value === active || undefined}
            onClick={disabled ? undefined : () => onChoose(value)}
            className={`${option} ${sizes[size ?? "normal"]} ${colors[isSelected ? "selected" : "normal"]}`}
          >
            {label}
            {/* Always there, so that the width stays the same. */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              aria-hidden
              className={`astra:size-control-icon astra:shrink-0 ${isSelected ? "" : "astra:invisible"}`}
            >
              <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
        );
      })}
    </ul>
  );
}
