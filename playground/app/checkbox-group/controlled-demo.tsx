"use client";

import { Checkbox, CheckboxGroup } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [days, setDays] = useState(["monday"]);
  const error = days.length > 2 ? "Choose at most two days." : undefined;

  return (
    <CheckboxGroup
      legend="Days"
      description={`${days.length} of 2 chosen`}
      value={days}
      onValueChange={setDays}
      error={error}
    >
      <Checkbox value="monday">Monday</Checkbox>
      <Checkbox value="wednesday">Wednesday</Checkbox>
      <Checkbox value="friday">Friday</Checkbox>
    </CheckboxGroup>
  );
}
