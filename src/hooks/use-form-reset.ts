import { type RefObject, useEffect } from "react";

/** Native fields go back to their default when a form is reset. This does the same for values kept in state. */
export function useFormReset(
  ref: RefObject<HTMLInputElement | HTMLSelectElement | HTMLFieldSetElement | null>,
  reset: () => void,
) {
  useEffect(() => {
    const form = ref.current?.form;
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  });
}
