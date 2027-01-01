"use client";

import {
  type ChangeEvent,
  type KeyboardEvent,
  memo,
  type ReactNode,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useFormReset } from "../../hooks/use-form-reset.ts";
import { labelText } from "../../utils/label-text.ts";
import { moveInList } from "../../utils/move-in-list.ts";
import { Input } from "../input/index.ts";
import type { ListBoxOption } from "../list-box/index.ts";
import { activeOptionId, Options } from "../list-box/options.tsx";
import { Overlay } from "../popover/overlay.tsx";
import type { ComboBoxProps } from "./combo-box.types.ts";

const message = "astra:px-control-x astra:py-control-y astra:text-content-muted astra:empty:hidden";

/** Keeps its last content while closed. Otherwise the whole list would come back while the popup fades out. */
const PopupContent = memo(
  ({ children }: { isShown: boolean; children: ReactNode }) => children,
  (_, { isShown }) => !isShown,
);
PopupContent.displayName = "PopupContent";

export function ComboBox({
  options,
  value,
  defaultValue = null,
  onValueChange,
  onInputValueChange,
  filter = true,
  allowCustom,
  loading,
  loadingMessage = "Loading…",
  emptyMessage = "No results",
  animation,
  size,
  name,
  form,
  disabled,
  readOnly,
  onChange,
  onKeyDown,
  onClick,
  onBlur,
  ref,
  ...props
}: ComboBoxProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [ownValue, setOwnValue] = useState(defaultValue);
  // Text that is being typed. `null` while the field shows the chosen option.
  const [typed, setTyped] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [listName, setListName] = useState<string>();

  const current = value === undefined ? ownValue : value;

  // Remembers the label, because the next search may no longer contain the chosen option.
  const [known, setKnown] = useState<ListBoxOption>();
  const found = options.find((option) => option.value === current);
  if (found && (found.value !== known?.value || found.label !== known.label)) setKnown(found);
  const currentLabel = (found ?? (known?.value === current ? known : undefined))?.label ?? current ?? "";

  const text = typed ?? currentLabel;
  const search = normalize(typed ?? "");
  const matches = filter ? options.filter((option) => normalize(option.label).includes(search)) : options;
  // With free text, "No results" would look like an error.
  const isShown = isOpen && (matches.length > 0 || loading === true || !allowCustom);

  useImperativeHandle(ref, () => inputRef.current!, []);

  useFormReset(inputRef, () => {
    setOwnValue(defaultValue);
    setTyped(null);
  });

  useLayoutEffect(() => {
    if (!isShown) return;
    const popup = popupRef.current as unknown as {
      showPopover(options: { source: HTMLElement }): void;
      hidePopover(): void;
    };
    // The source is what the browser puts the popup next to.
    popup.showPopover({ source: inputRef.current! });
    return () => popup.hidePopover();
  }, [isShown]);

  function open() {
    if (isOpen || readOnly) return;
    setListName(labelText(inputRef.current!));
    setIsOpen(true);
    setActive(typed === null ? current : null);
  }

  function choose(next: string | null) {
    setTyped(null);
    setIsOpen(false);
    if (next === current) return;
    setOwnValue(next);
    onValueChange?.(next);
  }

  /** Ends typing without a choice from the list. */
  function commit() {
    setIsOpen(false);
    if (typed === null) return;
    const exact = options.find((option) => !option.disabled && normalize(option.label) === search);
    if (search === "") choose(null);
    else if (exact) choose(exact.value);
    else choose(allowCustom ? typed.trim() : current);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event);
    open();
    setTyped(event.target.value);
    setActive(null);
    onInputValueChange?.(event.target.value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    // While composing, for example Japanese text, these keys belong to the input method.
    if (event.defaultPrevented || event.nativeEvent.isComposing) return;

    const enabled = matches.filter((option) => !option.disabled);
    const activeOption = isShown ? enabled.find((option) => option.value === active) : undefined;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isShown) open();
      else setActive(moveInList(event.key, enabled, activeOption)?.value ?? null);
    } else if (event.key === "Enter") {
      // The first Enter only ends typing. Otherwise it could submit a value that nobody has seen yet.
      if (activeOption || (typed !== null && !allowCustom)) event.preventDefault();
      if (activeOption) choose(activeOption.value);
      else commit();
    } else if (event.key === "Escape" && isShown) {
      // Prevented, so that a dialog around it stays open.
      event.preventDefault();
      setIsOpen(false);
    }
  }

  const listProps = { options: matches, active };

  return (
    <>
      <Input
        autoComplete="off"
        {...props}
        ref={inputRef}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isShown}
        aria-controls={id}
        aria-activedescendant={isShown ? activeOptionId(id, listProps) : undefined}
        size={size}
        form={form}
        disabled={disabled}
        readOnly={readOnly}
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          onClick?.(event);
          open();
        }}
        onBlur={(event) => {
          onBlur?.(event);
          commit();
        }}
      />
      {name && <input type="hidden" name={name} form={form} disabled={disabled} value={current ?? ""} />}
      <Overlay
        ref={popupRef}
        id={`${id}-popup`}
        // Opened and closed here, because the browser would already close it on a click into the input.
        popover="manual"
        animation={animation}
        // Keeps the focus in the input.
        onMouseDown={(event) => event.preventDefault()}
        className="astra:min-w-[anchor-size(width)]"
      >
        <PopupContent isShown={isShown}>
          <div role="status" className={message}>
            {loading ? loadingMessage : matches.length === 0 ? emptyMessage : null}
          </div>
          <Options
            {...listProps}
            id={id}
            aria-label={props["aria-label"] ?? listName}
            aria-labelledby={props["aria-labelledby"]}
            selected={current === null ? [] : [current]}
            size={size}
            onChoose={choose}
            className="astra:max-h-(--astra-list-height) astra:empty:hidden"
          />
        </PopupContent>
      </Overlay>
    </>
  );
}

function normalize(text: string) {
  return text.trim().toLowerCase();
}
