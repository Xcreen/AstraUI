import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document, { subtree: true, childList: true, attributeFilter: ["open", "inert"] });
  return () => observer.disconnect();
}

// shortcut: takes the last one in the page for the top one, track the opening order if dialogs open in another order.
function getTopDialog() {
  return [...document.querySelectorAll("dialog:modal:not([inert], [inert] *)")].at(-1) ?? null;
}

/**
 * The open modal dialog, no matter which component it belongs to. Everything outside it cannot be used.
 * One that is `inert` is about to close and would take the messages with it.
 */
export function useTopDialog() {
  return useSyncExternalStore(subscribe, getTopDialog, () => null);
}
