import assert from "node:assert/strict";
import test from "node:test";
import { cn } from "./utils.ts";

test("later classes win, falsy values are dropped", () => {
  assert.equal(cn("px-2 py-1", false, undefined, "px-4"), "py-1 px-4");
});

test("theme utilities merge with Tailwind's own", () => {
  assert.equal(cn("rounded-border", "rounded-full"), "rounded-full");
  assert.equal(cn("rounded-full", "rounded-border"), "rounded-border");
  assert.equal(cn("text-muted-color", "text-red-500"), "text-red-500");
  assert.equal(cn("border-surface", "border-red-500"), "border-red-500");
  assert.equal(cn("bg-emphasis", "bg-primary"), "bg-primary");
  assert.equal(cn("text-sm", "text-color"), "text-sm text-color");
  assert.equal(cn("border", "border-surface"), "border border-surface");
});
