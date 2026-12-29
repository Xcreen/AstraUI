import { inputClasses } from "../input/input-classes.ts";
import type { TextAreaProps } from "./text-area.types.ts";

export function TextArea({ variant, size, invalid, fluid, className, ...props }: TextAreaProps) {
  return (
    <textarea
      aria-invalid={invalid}
      {...props}
      className={inputClasses({ variant, size, invalid, fluid, className })}
    />
  );
}
