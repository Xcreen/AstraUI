import type { CSSProperties, ReactNode } from "react";
import { Description } from "../components/description/index.ts";
import { FieldError } from "../components/field-error/index.ts";
import type { Size } from "../types/index.ts";
import { controlText } from "./control-text.ts";

const base =
  "astra:inline-flex astra:flex-col astra:leading-control astra:has-disabled:opacity-(--astra-disabled-opacity)";

const labelClasses =
  "astra:flex astra:cursor-pointer astra:items-start astra:gap-control-gap astra:font-control astra:has-disabled:cursor-default";

/** Around the input and its mark. As high as one line of the label, so that it is centered on the first line. */
export const choiceBox = "astra:relative astra:size-[1lh] astra:shrink-0";

export const choiceInput =
  "astra:block astra:size-full astra:cursor-[inherit] astra:appearance-none astra:border astra:transition-colors " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-(--astra-focus-ring-offset) astra:focus-visible:outline-focus-ring";

export const choiceColors = {
  normal:
    "astra:border-control-border astra:enabled:hover:border-control-border-hover " +
    "astra:checked:border-primary astra:checked:bg-primary astra:enabled:checked:hover:border-primary-hover astra:enabled:checked:hover:bg-primary-hover",
  invalid: "astra:border-danger-text astra:checked:bg-danger astra:enabled:checked:hover:bg-danger-hover",
};

/** Without `invalid`, the browser decides, for example after an attempt to send a form without a required choice. */
export const choiceUserInvalid =
  "astra:user-invalid:border-danger-text astra:enabled:user-invalid:hover:border-danger-text";

type ChoiceProps = {
  /** The native input with its mark. */
  control: ReactNode;
  children?: ReactNode;
  description?: ReactNode;
  descriptionId: string;
  error?: ReactNode;
  errorId?: string;
  /** Start of the texts, below the label instead of the control. */
  indent?: string;
  size?: Size;
  className?: string;
  style?: CSSProperties;
};

/** Layout shared by `Checkbox`, `Radio` and `Switch`: a control, its label and the texts below. */
export function Choice({
  control,
  children,
  description,
  descriptionId,
  error,
  errorId,
  indent = "astra:ps-[calc(1lh+var(--astra-control-gap))]",
  size,
  className,
  style,
}: ChoiceProps) {
  return (
    <div className={[base, controlText[size ?? "normal"], className].filter(Boolean).join(" ")} style={style}>
      <label className={labelClasses}>
        {control}
        {/* In one element, so that a link in the text does not become a flex item of its own. */}
        {children && <span>{children}</span>}
      </label>
      {description && (
        <Description id={descriptionId} size={size} className={indent}>
          {description}
        </Description>
      )}
      <FieldError id={errorId} size={size} className={indent}>
        {error}
      </FieldError>
    </div>
  );
}
