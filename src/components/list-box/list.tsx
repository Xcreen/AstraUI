"use client";

import { type ComponentProps, type FocusEvent, type KeyboardEvent, useId, useState } from "react";
import { useTypeahead } from "../../hooks/use-typeahead.ts";
import { moveInList } from "../../utils/move-in-list.ts";
import { activeOptionId, Options } from "./options.tsx";

type ListProps = Omit<ComponentProps<typeof Options>, "id" | "active"> & {
  id?: string;
  multiple?: boolean;
  disabled?: boolean;
};

/** List that takes the focus itself. Which options are selected is up to the component around it. */
export function List({
  id,
  options: allOptions,
  selected,
  multiple,
  disabled,
  onChoose,
  onKeyDown,
  onFocus,
  onBlur,
  ...props
}: ListProps) {
  const ownId = useId();
  const listId = id ?? ownId;
  const [active, setActive] = useState<string | null>(null);
  const find = useTypeahead();
  const options = disabled ? allOptions.map((option) => ({ ...option, disabled })) : allOptions;
  const enabled = options.filter((option) => !option.disabled);

  function handleFocus(event: FocusEvent<HTMLUListElement>) {
    onFocus?.(event);
    // After a click, the pointer shows the place already.
    if (!event.currentTarget.matches(":focus-visible")) return;
    const start = enabled.find((option) => selected.includes(option.value)) ?? enabled[0];
    setActive(start?.value ?? null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      // A click, so that everyone around the list learns about it the same way.
      document.getElementById(activeOptionId(listId, { options, active }) ?? "")?.click();
      return;
    }

    const place = active ?? selected.at(-1);
    const current = enabled.find((option) => option.value === place);
    const next =
      moveInList(event.key, enabled, current) ?? find(event.key, enabled, current, (option) => option.label);
    if (!next) return;
    event.preventDefault();
    setActive(next.value);
  }

  return (
    <Options
      tabIndex={enabled.length > 0 ? 0 : undefined}
      aria-multiselectable={multiple}
      aria-disabled={disabled}
      {...props}
      id={listId}
      aria-activedescendant={activeOptionId(listId, { options, active })}
      options={options}
      selected={selected}
      active={active}
      onChoose={onChoose}
      onFocus={handleFocus}
      onBlur={(event) => {
        onBlur?.(event);
        setActive(null);
      }}
      onKeyDown={handleKeyDown}
    />
  );
}
