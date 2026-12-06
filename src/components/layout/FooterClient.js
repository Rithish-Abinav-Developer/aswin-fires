"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToTarget } from "@/lib/lenis";

const noop = () => () => {};

/** Current year, read on the client (keeps the prerendered shell deterministic). */
export function CurrentYear() {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => null);
  return <span>{year}</span>;
}

export function BackToTop({ className }) {
  return (
    <button type="button" className={className} onClick={() => scrollToTarget(0)} aria-label="Back to top">
      <ArrowUp size={20} />
    </button>
  );
}
