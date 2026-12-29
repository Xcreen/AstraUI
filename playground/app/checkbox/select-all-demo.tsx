"use client";

import { Checkbox } from "astraui";
import { useState } from "react";

export function SelectAllDemo() {
  const toppings = ["Cheese", "Mushrooms", "Olives"];
  const [selected, setSelected] = useState(["Cheese"]);
  const all = selected.length === toppings.length;

  return (
    <div role="group" aria-label="Toppings" className="flex flex-col gap-2">
      <Checkbox
        checked={all}
        indeterminate={selected.length > 0 && !all}
        onCheckedChange={(checked) => setSelected(checked ? toppings : [])}
      >
        All toppings
      </Checkbox>
      {toppings.map((topping) => (
        <Checkbox
          key={topping}
          className="ms-6"
          checked={selected.includes(topping)}
          onCheckedChange={(checked) =>
            setSelected(checked ? [...selected, topping] : selected.filter((other) => other !== topping))
          }
        >
          {topping}
        </Checkbox>
      ))}
    </div>
  );
}
