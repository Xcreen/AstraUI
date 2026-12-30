import type { ComponentProps } from "react";

/**
 * Takes all native props of `<div>` and the `ref`. Give it an `id` and set that as `aria-describedby` of the field or
 * group, so that screen readers announce the text with it. Without children it renders nothing.
 */
export type FieldErrorProps = ComponentProps<"div">;
