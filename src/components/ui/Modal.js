"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import styles from "./Modal.module.css";
import { pauseScroll, resumeScroll, scrollToTarget } from "@/lib/lenis";

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible modal: blurred backdrop, ESC + outside click to close,
 * focus trap, body scroll lock, focus restored on close.
 * size: "lg" (product gallery) | "split" (project popup) | "doc" (PDF preview)
 */
export default function Modal({ open, onClose, label, size = "lg", children }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement;
    const scrollY = window.scrollY;
    const body = document.body;
    const prev = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (sbw > 0) body.style.paddingRight = `${sbw}px`;
    pauseScroll();

    const panel = panelRef.current;
    requestAnimationFrame(() => panel?.querySelector("[data-autofocus]")?.focus() || panel?.focus());

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab" && panel) {
        const els = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
      resumeScroll();
      scrollToTarget(scrollY, { immediate: true });
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className={styles.root}>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} data-lenis-prevent className={`${styles.panel} ${styles[size]}`}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close dialog" data-autofocus>
          <X size={22} />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
