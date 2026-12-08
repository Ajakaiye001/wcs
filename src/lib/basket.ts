"use client";

import { useSyncExternalStore } from "react";

/**
 * The basket, kept in this browser only (localStorage). It holds two kinds of line:
 * - "buy" lines, paid for online through Stripe. The price here is for display only:
 *   the checkout route recalculates every price from the catalogue on the server.
 * - "quote" lines, sent to the business as a quote request.
 */
export type BasketLine = {
  /** productId + choice + details: adding the same thing again increases the quantity. */
  key: string;
  productId: string;
  mode: "buy" | "quote";
  name: string;
  href: string;
  image?: string;
  /** Selected option, e.g. pack size or wattage. */
  choice?: string;
  /** Quote lines: lengths, colour or notes the customer typed. */
  details?: string;
  quantity: number;
  /** Buy lines: unit price in euro incl. VAT, and its unit label. */
  unitPrice?: number;
  unit?: string;
};

const STORAGE_KEY = "lcas-basket-v1";
const MAX_QTY = 999;
const EMPTY: BasketLine[] = [];

let lines: BasketLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : null;
    if (Array.isArray(parsed)) {
      lines = parsed.filter(
        (l): l is BasketLine =>
          !!l && typeof l.key === "string" && typeof l.productId === "string" && Number.isInteger(l.quantity) && l.quantity > 0,
      );
    }
  } catch {
    lines = EMPTY;
  }
}

function commit(next: BasketLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: the basket still works for this visit */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  // Keep tabs in step: a change in another tab updates this one.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    loaded = false;
    load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function snapshot() {
  load();
  return lines;
}

export function useBasket(): BasketLine[] {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export function lineKey(productId: string, choice?: string, details?: string) {
  return [productId, choice ?? "", (details ?? "").trim().toLowerCase()].join("|");
}

export function addToBasket(line: Omit<BasketLine, "key">) {
  load();
  const key = lineKey(line.productId, line.choice, line.details);
  const existing = lines.find((l) => l.key === key);
  const quantity = Math.max(1, Math.min(MAX_QTY, Math.round(line.quantity)));
  commit(
    existing
      ? lines.map((l) => (l.key === key ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + quantity) } : l))
      : [...lines, { ...line, key, quantity }],
  );
}

export function setQuantity(key: string, quantity: number) {
  load();
  if (quantity <= 0) return removeLine(key);
  commit(lines.map((l) => (l.key === key ? { ...l, quantity: Math.min(MAX_QTY, Math.round(quantity)) } : l)));
}

export function removeLine(key: string) {
  load();
  commit(lines.filter((l) => l.key !== key));
}

export function clearMode(mode: BasketLine["mode"]) {
  load();
  commit(lines.filter((l) => l.mode !== mode));
}

export function basketCount(all: BasketLine[]) {
  return all.reduce((n, l) => n + l.quantity, 0);
}
