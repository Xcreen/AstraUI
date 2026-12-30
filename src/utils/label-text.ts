/** Name for the list of a field. It cannot refer to the field itself: browsers would read out the field's value. */
export function labelText(field: HTMLButtonElement | HTMLInputElement) {
  return Array.from(field.labels ?? [], (label) => label.textContent).join(" ") || undefined;
}
