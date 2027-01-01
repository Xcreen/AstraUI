"use client";

import { Select, Toaster, type ToasterPosition } from "astraui";
import { useState } from "react";

const positions: { value: ToasterPosition; label: string }[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

const durations = [
  { value: "2000", label: "2 seconds" },
  { value: "5000", label: "5 seconds" },
  { value: "10000", label: "10 seconds" },
  { value: "Infinity", label: "Until closed" },
];

export function ToasterDemo() {
  const [position, setPosition] = useState("bottom-right");
  const [duration, setDuration] = useState("5000");

  return (
    <>
      <Select aria-label="Position" options={positions} value={position} onValueChange={setPosition} />
      <Select aria-label="Duration" options={durations} value={duration} onValueChange={setDuration} />
      <Toaster position={position as ToasterPosition} duration={Number(duration)} />
    </>
  );
}
