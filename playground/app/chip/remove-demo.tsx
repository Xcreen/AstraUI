"use client";

import { Chip } from "astraui";
import { useRef, useState } from "react";

const sizes = { React: "small", Vue: undefined, Svelte: "large" } as const;

export function RemoveDemo() {
  const [libraries, setLibraries] = useState<(keyof typeof sizes)[]>(["React", "Vue", "Svelte"]);
  const status = useRef<HTMLParagraphElement>(null);

  return (
    <>
      {libraries.map((library) => (
        <Chip
          key={library}
          size={sizes[library]}
          onRemove={() => {
            setLibraries(libraries.filter((other) => other !== library));
            // The focused button is about to disappear.
            status.current?.focus();
          }}
        >
          {library}
        </Chip>
      ))}
      <p ref={status} tabIndex={-1}>
        {libraries.length} libraries selected
      </p>
    </>
  );
}
