"use client";

import { Alert, Button } from "astraui";
import { useRef, useState } from "react";

export function CloseDemo() {
  const [shown, setShown] = useState(true);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <>
      <Button ref={button} onClick={() => setShown(true)}>
        Show alert
      </Button>
      {shown && (
        <Alert
          severity="warn"
          role="status"
          closable
          onClose={() => {
            setShown(false);
            // The focused button is about to disappear.
            button.current?.focus();
          }}
        >
          Your trial ends in three days.
        </Alert>
      )}
    </>
  );
}
