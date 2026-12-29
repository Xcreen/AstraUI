"use client";

import { Button, FieldError, Input, Label } from "astraui";
import { useState } from "react";

export function ValidationDemo() {
  const [error, setError] = useState("");

  return (
    <form
      noValidate
      className="flex flex-col items-start gap-1"
      onSubmit={(event) => {
        event.preventDefault();
        const city = new FormData(event.currentTarget).get("city");
        setError(city ? "" : "Enter a city.");
      }}
    >
      <Label htmlFor="city">City</Label>
      <Input id="city" name="city" required invalid={Boolean(error)} aria-describedby="city-error" />
      <FieldError id="city-error" role="alert">
        {error}
      </FieldError>
      <Button type="submit">Send</Button>
    </form>
  );
}
