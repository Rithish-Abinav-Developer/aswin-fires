"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Phone, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import { siteConfig } from "@/data/siteConfig";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { lockScroll, unlockScroll } from "@/lib/lenis";
import styles from "./MobileMenu.module.css";

const subLinks = {
  solutions: solutions.map((s) => ({ label: s.cardTitle, href: `/solutions/${s.slug}` })),
  industries: industries.map((i) => ({ label: i.title, href: `/industries#${i.id}` })),
};

const FOCUSABLE = 'a[href]:not([tabindex="-1"]), button:not([disabled])';

/**
 * Mobile / tablet navigation: a drawer that slides in from the left over a dark overlay.
 * Always mounted (so the transform transition can run both ways); `inert` while closed keeps it
 * out of the tab order and the accessibility tree. Closes on X, overlay click, Escape and link click.
 */
export default function MobileMenu({ open, onClose, pathname, returnFocusRef }) {
  const [expanded, setExpanded] = useState(null);
  const drawerRef = useRef(null);
  // keep the latest onClose without re-running the open/close effect when the parent re-renders
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    const returnTo = returnFocusRef?.current;
    lockScroll();
    const focusId = requestAnimationFrame(() => drawer?.querySelector("[data-autofocus]")?.focus({ preventScroll: true }));

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setExpanded(null);
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !drawer) return;
      const els = [...drawer.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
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
    };
    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(focusId);
      document.removeEventListener("keydown", onKey);
      unlockScroll();
      returnTo?.focus?.({ preventScroll: true });
    };
  }, [open, returnFocusRef]);

  // every close path collapses the sub-menus, so the drawer always reopens compact
  const close = () => {
    setExpanded(null);
    onCloseRef.current();
  };

  return (
    <div className={`${styles.root} ${open ? styles.open : ""}`} inert={!open}>
      <div className={styles.overlay} onClick={close} aria-hidden="true" />

      <div ref={drawerRef} id="mobile-menu" className={`${styles.drawer} grain`} role="dialog" aria-modal="true" aria-label="Site menu" data-lenis-prevent>
        <div className={styles.top}>
          <Link href="/" onClick={close} aria-label="Aswin Fire – home">
            <Logo size="sm" />
          </Link>
          <button type="button" className={styles.close} onClick={close} aria-label="Close menu" data-autofocus>
            <X size={24} />
          </button>
        </div>

        <nav aria-label="Mobile">
          <ul className={styles.list}>
            {mainNav.map((item, i) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const isOpen = expanded === item.mega;
              return (
                <li key={item.href} className={styles.item} style={{ "--i": i }}>
                  <div className={styles.row}>
                    <Link href={item.href} onClick={close} className={`${styles.link} ${active ? styles.active : ""}`} aria-current={active ? "page" : undefined}>
                      {item.label}
                    </Link>
                    {item.mega && (
                      <button
                        type="button"
                        className={styles.expand}
                        aria-expanded={isOpen}
                        aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label}`}
                        onClick={() => setExpanded(isOpen ? null : item.mega)}
                      >
                        <ChevronDown size={20} className={isOpen ? styles.flip : ""} />
                      </button>
                    )}
                  </div>
                  {item.mega && (
                    <div className={`${styles.sub} ${isOpen ? styles.subOpen : ""}`}>
                      <ul className={styles.subInner}>
                        {subLinks[item.mega].map((s) => (
                          <li key={s.href}>
                            <Link href={s.href} onClick={close} tabIndex={isOpen ? 0 : -1}>
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.foot}>
          <Button href="/get-a-quote" label="Get a Quote" onClick={close} />
          <div className={styles.contacts}>
            <a href={siteConfig.phones.office[0].href}>
              <Phone size={18} aria-hidden="true" /> {siteConfig.phones.office[0].display}
            </a>
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
