"use client";

import { useEffect, useRef, useState } from "react";
import type { AvatarProps } from "./avatar.types.ts";

const base =
  "astra:inline-flex astra:shrink-0 astra:items-center astra:justify-center astra:overflow-hidden astra:bg-secondary astra:leading-control " +
  "astra:font-control astra:text-secondary-contrast astra:select-none astra:[&>svg]:size-control-icon";

// As high as a button of the same size: one line, padding and border.
const sizes = {
  small: "astra:size-[calc(1lh+2*var(--astra-control-y-sm)+2px)] astra:text-control-sm",
  normal: "astra:size-[calc(1lh+2*var(--astra-control-y)+2px)] astra:text-control",
  large: "astra:size-[calc(1lh+2*var(--astra-control-y-lg)+2px)] astra:text-control-lg",
};

function Person() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-5 0-9 2.7-9 6v2h18v-2c0-3.3-4-6-9-6Z" />
    </svg>
  );
}

export function Avatar({ src, alt, children, size, rounded, className, ...props }: AvatarProps) {
  // The address and not just "failed", so that a new picture gets its own try.
  const [failedSrc, setFailedSrc] = useState<string>();
  const picture = useRef<HTMLImageElement>(null);

  // A picture from the server can fail before React listens. Setting the address again repeats the error event.
  useEffect(() => {
    if (src && picture.current?.complete && !picture.current.naturalWidth) picture.current.src = src;
  }, [src]);

  const classes = [
    base,
    sizes[size ?? "normal"],
    rounded ? "astra:rounded-pill" : "astra:rounded-control",
    className,
  ];

  return (
    // The name is on the outer element, so that it is the same for picture, initials and icon.
    <span
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
      {...props}
      className={classes.filter(Boolean).join(" ")}
    >
      {src && src !== failedSrc ? (
        // eslint-disable-next-line @next/next/no-img-element -- the package does not depend on Next.js
        <img
          ref={picture}
          src={src}
          alt=""
          onError={() => setFailedSrc(src)}
          className="astra:size-full astra:object-cover"
        />
      ) : (
        (children ?? <Person />)
      )}
    </span>
  );
}
