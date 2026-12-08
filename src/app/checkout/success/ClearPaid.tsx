"use client";

import { useEffect } from "react";
import { clearMode } from "@/lib/basket";

/** Empties the pay-online part of the basket once Stripe has confirmed the payment. */
export function ClearPaid() {
  useEffect(() => clearMode("buy"), []);
  return null;
}
