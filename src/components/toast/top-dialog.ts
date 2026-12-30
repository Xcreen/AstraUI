import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document, { subtree: true, childList: true, attributeFilter: ["open"] });
  return () => observer.disconnect();
}

// shortcut: takes the last one in the page for the top one, track the opening order if dialogs open in another order.
function getTopDialog() {
  return [...document.querySelectorAll("dialog:modal")].at(-1) ?? null;
}

/** The open modal dialog, no matter which component it belongs to. Everything outside it cannot be used. */
export function useTopDialog() {
  return useSyncExternalStore(subscribe, getTopDialog, () => null);
}
