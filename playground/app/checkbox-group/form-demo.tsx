"use client";

import { Button, Checkbox, CheckboxGroup } from "astraui";
import { useState } from "react";

export function FormDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(new FormData(event.currentTarget).getAll("contact").join(", "));
      }}
    >
      <CheckboxGroup legend="How can we reach you?" name="contact" required>
        <Checkbox value="email">Email</Checkbox>
        <Checkbox value="phone">Phone</Checkbox>
      </CheckboxGroup>
      <div className="flex gap-3">
        <Button type="submit">Send</Button>
        <Button type="reset" severity="secondary">
          Reset
        </Button>
      </div>
      <output>{sent && `Sent: ${sent}`}</output>
    </form>
  );
}
