"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { mainNav } from "@/data/navigation";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import TopBar from "./TopBar";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import styles from "./Navbar.module.css";

const isActive = (pathname, href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/** Fixed site header: transparent over heroes, dark + blurred after 80px. */
export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(null); // "solutions" | "industries" | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef();
  const burgerRef = useRef(null);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // The drawer only exists below the desktop breakpoint: close it if the window grows past it,
  // so its scroll lock can't outlive it.
  useEffect(() => {
    if (!mobileOpen) return;
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = (e) => e.matches && setMobileOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => e.key === "Escape" && setMenu(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  const openMenu = (key) => {
    clearTimeout(closeTimer.current);
    setMenu(key);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 160);
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled || menu ? styles.solid : ""}`}>
        <TopBar hidden={scrolled} />
        <nav className={styles.nav} aria-label="Main">
          <Link href="/" className={styles.logo} aria-label="Aswin Fire – home" onClick={() => setMenu(null)}>
            <Logo />
          </Link>

          <ul className={styles.links} onMouseLeave={scheduleClose}>
            {mainNav.map((item) => {
              const active = [item.href, ...(item.also || [])].some((h) => isActive(pathname, h));
              if (!item.mega) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`${styles.link} ${active ? styles.active : ""}`}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setMenu(null)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const open = menu === item.mega;
              return (
                <li key={item.href} className={styles.hasMenu} onMouseEnter={() => openMenu(item.mega)}>
                  <Link
                    href={item.href}
                    className={`${styles.link} ${active ? styles.active : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenu(null)}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className={styles.caret}
                    aria-expanded={open}
                    aria-label={`${open ? "Close" : "Open"} ${item.label} menu`}
                    onClick={() => (open ? setMenu(null) : openMenu(item.mega))}
                  >
                    <ChevronDown size={15} className={open ? styles.flip : ""} />
                  </button>
                  <MegaMenu type={item.mega} open={open} onNavigate={() => setMenu(null)} onMouseEnter={() => openMenu(item.mega)} />
                </li>
              );
            })}
          </ul>

          <div className={styles.actions}>
            <Button href="/get-a-quote" label="Get a Quote" className={styles.quote} />
            <button
              ref={burgerRef}
              type="button"
              className={styles.burger}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={26} />
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu open={mobileOpen} onClose={closeMobile} pathname={pathname} returnFocusRef={burgerRef} />
    </>
  );
}
