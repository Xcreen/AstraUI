"use client";

import { ComboBox } from "astraui";
import { useRef, useState } from "react";

const names = ["Aachen", "Berlin", "Bern", "Graz", "Hamburg", "Linz", "Munich", "Vienna", "Zurich"];
const all = names.map((name) => ({ value: name.toLowerCase(), label: name }));

/** Stands in for a request to your server. */
async function findCities(text: string) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return all.filter((city) => city.value.includes(text.toLowerCase()));
}

export function AsyncDemo() {
  const [cities, setCities] = useState(all);
  const [loading, setLoading] = useState(false);
  const latest = useRef("");

  async function search(text: string) {
    latest.current = text;
    setLoading(true);
    const found = await findCities(text);
    // A slow answer must not replace the one for newer text.
    if (latest.current !== text) return;
    setCities(found);
    setLoading(false);
  }

  return <ComboBox aria-label="City" filter={false} loading={loading} options={cities} onInputValueChange={search} />;
}
