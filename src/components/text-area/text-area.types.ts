import type { ComponentProps } from "react";
import type { InputProps } from "../input/index.ts";

/**
 * Takes all native props of `<textarea>` and the `ref`, and looks like an `Input` with the same props.
 * Give it a `Label` or an `aria-label`, a placeholder does not replace them.
 */
export type TextAreaProps = ComponentProps<"textarea"> & Pick<InputProps, "variant" | "size" | "invalid" | "fluid">;
