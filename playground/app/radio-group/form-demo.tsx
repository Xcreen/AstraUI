"use client";

import { Button, Radio, RadioGroup } from "astraui";
import { useState } from "react";

export function FormDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(String(new FormData(event.currentTarget).get("size")));
      }}
    >
      <RadioGroup legend="Shirt size" name="size" required>
        <Radio value="s">Small</Radio>
        <Radio value="m">Medium</Radio>
        <Radio value="l">Large</Radio>
      </RadioGroup>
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
