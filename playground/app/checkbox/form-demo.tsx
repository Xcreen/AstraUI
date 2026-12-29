"use client";

import { Button, Checkbox } from "astraui";
import { useState } from "react";

export function FormDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(new FormData(event.currentTarget).getAll("topics").join(", "));
      }}
    >
      <Checkbox name="terms" required>
        Accept the terms (required)
      </Checkbox>
      <Checkbox name="topics" value="news" defaultChecked>
        News
      </Checkbox>
      <Checkbox name="topics" value="offers">
        Offers
      </Checkbox>
      <Button type="submit">Send</Button>
      <output>{sent && `Sent topics: ${sent}`}</output>
    </form>
  );
}
