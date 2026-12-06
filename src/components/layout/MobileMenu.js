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
import styles from "./MobileMenu.module.css";
import { pauseScroll, resumeScroll } from "@/lib/lenis";

const subLinks = {
  solutions: solutions.map((s) => ({ label: s.cardTitle, href: `/solutions/${s.slug}` })),
  industries: industries.map((i) => ({ label: i.title, href: `/industries#${i.id}` })),
};

/** Full-screen dark mobile menu with staggered links and expandable groups. */
export default function MobileMenu({ open, onClose, pathname }) {
  const [expanded, setExpanded] = useState(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const prev = body.style.overflow;
    body.style.overflow = "hidden";
    pauseScroll();
    const panel = panelRef.current;
    panel?.querySelector("button")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel) {
        const els = [...panel.querySelectorAll("a[href], button")];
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
      body.style.overflow = prev;
      resumeScroll();
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      ref={panelRef}
      className={`${styles.menu} grain ${open ? styles.open : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={!open}
    >
      <div className={styles.top}>
        <Link href="/" onClick={onClose} aria-label="Aswin Fire – home">
          <Logo size="sm" />
        </Link>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close menu">
          <X size={26} />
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
                  <Link href={item.href} onClick={onClose} className={`${styles.link} ${active ? styles.active : ""}`} aria-current={active ? "page" : undefined}>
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
                      <ChevronDown size={22} className={isOpen ? styles.flip : ""} />
                    </button>
                  )}
                </div>
                {item.mega && (
                  <div className={`${styles.sub} ${isOpen ? styles.subOpen : ""}`}>
                    <ul className={styles.subInner}>
                      {subLinks[item.mega].map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} onClick={onClose} tabIndex={isOpen ? 0 : -1}>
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
        <Button href="/get-a-quote" label="Get a Quote" onClick={onClose} />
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
  );
}
