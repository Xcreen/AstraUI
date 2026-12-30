import { inputClasses } from "./input-classes.ts";
import type { InputProps } from "./input.types.ts";

export function Input({ variant, size, invalid, fluid, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid}
      {...props}
      className={inputClasses({ variant, size, invalid, fluid, className })}
    />
  );
}
