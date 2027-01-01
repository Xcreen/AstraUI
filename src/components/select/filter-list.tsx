"use client";

import { type ComponentProps, type KeyboardEvent, type RefObject, useState } from "react";
import { moveInList } from "../../utils/move-in-list.ts";
import { normalize } from "../../utils/normalize.ts";
import { Input } from "../input/index.ts";
import { ListMessage } from "../list-box/list-message.tsx";
import { activeOptionId, Options } from "../list-box/options.tsx";

type FilterListProps = Omit<ComponentProps<typeof Options>, "ref" | "active" | "onKeyDown"> & {
  multiple?: boolean;
  filterPlaceholder: string;
  emptyMessage: string;
  listRef: RefObject<HTMLUListElement | null>;
  searchRef: RefObject<HTMLInputElement | null>;
  onKeyDown: (event: KeyboardEvent) => void;
};

/** List with a search field above it, which keeps the focus. */
export function FilterList({
  id,
  options,
  selected,
  multiple,
  size,
  filterPlaceholder,
  emptyMessage,
  listRef,
  searchRef,
  onChoose,
  onKeyDown,
  ...props
}: FilterListProps) {
  const [text, setText] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const search = normalize(text);
  const matches = options.filter((option) => normalize(option.label).includes(search));
  const enabled = matches.filter((option) => !option.disabled);
  // Enter takes the first match, without an arrow key before it.
  const current =
    enabled.find((option) => option.value === active) ??
    (search === "" ? enabled.find((option) => selected.includes(option.value)) : undefined) ??
    enabled[0];
  const listProps = { options: matches, active: current?.value ?? null };

  function choose(value: string) {
    setActive(value);
    onChoose(value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // While composing, for example Japanese text, these keys belong to the input method.
    if (event.nativeEvent.isComposing) return;
    onKeyDown(event);

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActive(moveInList(event.key, enabled, current)?.value ?? null);
    } else if (event.key === "Enter") {
      // Otherwise it would submit the form around the select.
      event.preventDefault();
      if (current) choose(current.value);
    }
  }

  return (
    // Keeps the focus in the search field.
    <div onMouseDown={(event) => event.target !== searchRef.current && event.preventDefault()}>
      <div className="astra:p-(--astra-list-padding)">
        <Input
          ref={searchRef}
          role="combobox"
          aria-label={filterPlaceholder}
          aria-autocomplete="list"
          aria-expanded
          aria-controls={id}
          aria-activedescendant={activeOptionId(id, listProps)}
          autoComplete="off"
          placeholder={filterPlaceholder}
          size={size}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setActive(null);
            listRef.current!.scrollTop = 0;
          }}
          onKeyDown={handleKeyDown}
          // As wide as the popup, without widening it.
          className="astra:w-0 astra:min-w-full"
        />
        <ListMessage>{matches.length === 0 ? emptyMessage : null}</ListMessage>
      </div>
      <Options
        aria-multiselectable={multiple}
        {...props}
        {...listProps}
        ref={listRef}
        id={id}
        selected={selected}
        size={size}
        onChoose={choose}
      />
    </div>
  );
}
