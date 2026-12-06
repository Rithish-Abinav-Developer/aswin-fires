import Link from "next/link";
import { ChevronRight } from "lucide-react";
import styles from "./Breadcrumb.module.css";

/** items: [{ label, href? }] – last item is the current page. */
export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        <li>
          <Link href="/" className="link-u">
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.label} className={styles.item}>
            <ChevronRight size={14} aria-hidden="true" />
            {item.href && i < items.length - 1 ? (
              <Link href={item.href} className="link-u">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
