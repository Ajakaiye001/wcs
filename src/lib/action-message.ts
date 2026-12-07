"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Lets a page tell the floating WhatsApp button / mobile action bar what to say.
 * On a product page the bar's WhatsApp button then names that product.
 */
let current: string | null = null;
const listeners = new Set<() => void>();

function set(message: string | null) {
  current = message;
  listeners.forEach((l) => l());
}

export function useActionMessage() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => null,
  );
}

/** Set the page's WhatsApp message while this component is mounted and visible. */
export function useSetActionMessage(message: string | null) {
  useEffect(() => {
    set(message);
    return () => set(null);
  }, [message]);
}
