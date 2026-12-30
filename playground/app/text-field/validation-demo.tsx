"use client";

import { Button, TextField } from "astraui";
import { useState } from "react";

export function ValidationDemo() {
  const [error, setError] = useState("");

  return (
    <form
      noValidate
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const email = event.currentTarget.elements.namedItem("email") as HTMLInputElement;
        setError(email.validity.valid ? "" : "Enter a complete email address.");
        if (!email.validity.valid) email.focus();
      }}
    >
      <TextField
        label="Work email"
        name="email"
        type="email"
        required
        description="We only use it for receipts."
        error={error}
      />
      <Button type="submit">Send</Button>
    </form>
  );
}
