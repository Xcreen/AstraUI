import type { ComponentProps, ReactNode } from "react";
import type { Size } from "../../types/index.ts";

export type AvatarProps = Omit<ComponentProps<"span">, "children"> & {
  /** Address of the picture. */
  src?: string;
  /** Name of the person. Use `""` if the name is already next to the avatar, then screen readers skip it. */
  alt: string;
  /** Initials or an SVG icon, shown without a picture or when it fails to load. Defaults to a person icon. */
  children?: ReactNode;
  size?: Size;
  /** Round avatar. */
  rounded?: boolean;
};
