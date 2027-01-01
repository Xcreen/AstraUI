/** Color of a component by meaning. Without a severity, components use the primary color. */
export type Severity = "secondary" | "success" | "info" | "warn" | "danger" | "contrast";

/** Size of a component. Without a size, components use the normal size. */
export type Size = "small" | "large";

/** Side of the trigger on which something opens. */
export type Placement = "top" | "bottom" | "left" | "right";

/** How something opens. It closes the same way backwards. With reduced motion, all except `"none"` only fade. */
export type OpenAnimation = "fade" | "slide" | "spring" | "reveal" | "none";
