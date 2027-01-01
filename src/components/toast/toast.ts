"use client";

import type { ToastOptions } from "./toast.types.ts";

export type QueuedToast = ToastOptions & { id: number; closing?: boolean };

let queue: QueuedToast[] = [];
let nextId = 0;
const listeners = new Set<() => void>();

function setQueue(next: QueuedToast[]) {
  queue = next;
  listeners.forEach((listener) => listener());
}

/** Shows a message in the `Toaster`, in front of the others. Returns a function that removes it. */
export function toast(options: ToastOptions) {
  const item = { ...options, id: nextId++ };
  setQueue([...queue, item]);
  return () => removeToast(item.id);
}

/** Lets the `Toaster` play the closing animation. It calls `dropToast` afterwards. */
export function removeToast(id: number) {
  setQueue(queue.map((item) => (item.id === id ? { ...item, closing: true } : item)));
}

export function dropToast(id: number) {
  setQueue(queue.filter((item) => item.id !== id));
}

export function getQueue() {
  return queue;
}

export function subscribeToQueue(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
