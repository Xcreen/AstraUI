"use client";

import { type KeyboardEvent, type ToggleEvent, useId, useRef, useState } from "react";
import { useFormReset } from "../../hooks/use-form-reset.ts";
import { labelText } from "../../utils/label-text.ts";
import { inputClasses } from "../input/input-classes.ts";
import { List } from "../list-box/list.tsx";
import { useSelection } from "../list-box/use-selection.ts";
import { Overlay } from "../popover/overlay.tsx";
import { FilterList } from "./filter-list.tsx";
import type { SelectProps } from "./select.types.ts";

const base =
  "astra:inline-flex astra:cursor-pointer astra:items-center astra:justify-between astra:gap-control-gap astra:text-start " +
  "astra:disabled:cursor-default";

// The width is on the text, so that the button still grows and shrinks with a width from outside.
const textBase = "astra:w-(--astra-select-width) astra:grow astra:truncate";

const placeholders = {
  normal: "astra:text-content-muted",
  filled: "astra:text-content-text/80",
};

/** A native select counts its default options as selected after a form reset too. Here all of them are selected. */
function markSelected(option: HTMLOptionElement | null) {
  if (option) option.defaultSelected = true;
}

export function Select({
  options,
  multiple,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  filter,
  filterPlaceholder = "Search",
  emptyMessage = "No results",
  variant,
  size,
  invalid,
  fluid,
  required,
  animation,
  disabled,
  name,
  form,
  id,
  className,
  onKeyDown,
  ...props
}: SelectProps) {
  const ownId = useId();
  const triggerId = id ?? `${ownId}-trigger`;
  const popupId = `${ownId}-popup`;
  const listId = `${ownId}-list`;

  const { selected, choose, reset } = useSelection({ multiple, value, defaultValue, onValueChange } as SelectProps);
  const [isOpen, setIsOpen] = useState(false);
  const [openings, setOpenings] = useState(0);
  const [listName, setListName] = useState<string>();
  const [isMissing, setIsMissing] = useState(false);
  const fieldRef = useRef<HTMLSelectElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useFormReset(fieldRef, () => {
    reset();
    setIsMissing(false);
  });

  const showInvalid = invalid ?? ((isMissing && selected.length === 0) || undefined);
  const text = selected.map((item) => options.find((option) => option.value === item)?.label ?? item).join(", ");

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || isOpen || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
    event.preventDefault();
    // Unlike showPopover(), a click also tells the browser where to put the popup.
    event.currentTarget.click();
  }

  function handleBeforeToggle(event: ToggleEvent<HTMLDivElement>) {
    setIsOpen(event.newState === "open");
    if (event.newState === "open") setOpenings((count) => count + 1);
    setListName(labelText(document.getElementById(triggerId) as HTMLButtonElement));
  }

  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    if (event.newState !== "open") return;
    (searchRef.current ?? listRef.current)?.focus();
    listRef.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
  }

  const names = { "aria-label": props["aria-label"] ?? listName, "aria-labelledby": props["aria-labelledby"] };
  const listProps = {
    ...names,
    id: listId,
    options,
    selected,
    multiple,
    size,
    onChoose(item: string) {
      choose(item);
      if (!multiple) popupRef.current?.hidePopover();
    },
    onKeyDown(event: KeyboardEvent) {
      // Closing puts the focus back on the button, and from there Tab goes on to the next field.
      if (event.key === "Tab") popupRef.current?.hidePopover();
    },
    className: "astra:max-h-(--astra-list-height)",
  };

  return (
    <>
      {/* Submits and checks the value. Before the button, because a Label reads the state of the element after it. */}
      <select
        ref={fieldRef}
        multiple
        name={name}
        form={form}
        required={required}
        disabled={disabled}
        aria-invalid={showInvalid}
        aria-hidden
        tabIndex={-1}
        // When a required value is missing, the browser moves the focus here.
        onFocus={() => document.getElementById(triggerId)?.focus()}
        onInvalid={() => setIsMissing(true)}
        className="astra:pointer-events-none astra:fixed astra:size-px astra:opacity-0"
      >
        {selected.map((item) => (
          <option key={item} ref={markSelected} value={item} />
        ))}
      </select>
      <button
        aria-invalid={showInvalid}
        {...props}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup={filter ? "dialog" : "listbox"}
        aria-expanded={isOpen}
        aria-controls={filter ? popupId : listId}
        aria-required={required}
        disabled={disabled}
        popoverTarget={popupId}
        onKeyDown={handleTriggerKeyDown}
        className={inputClasses({
          variant,
          size,
          invalid: showInvalid,
          fluid,
          className: className ? `${base} ${className}` : base,
        })}
      >
        <span className={`${textBase} ${text ? "" : placeholders[variant ?? "normal"]}`}>
          {/* The space keeps the height of an empty field. */}
          {text || placeholder || "\u00A0"}
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          aria-hidden
          className="astra:size-control-icon astra:shrink-0"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <Overlay
        ref={popupRef}
        id={popupId}
        {...(filter && { ...names, role: "dialog" })}
        animation={animation}
        onBeforeToggle={handleBeforeToggle}
        onToggle={handleToggle}
        className="astra:min-w-[anchor-size(width)]"
      >
        {filter ? (
          <FilterList
            // Starts again without a search text each time it opens.
            key={openings}
            {...listProps}
            listRef={listRef}
            searchRef={searchRef}
            filterPlaceholder={filterPlaceholder}
            emptyMessage={emptyMessage}
          />
        ) : (
          <List ref={listRef} {...listProps} />
        )}
      </Overlay>
    </>
  );
}
