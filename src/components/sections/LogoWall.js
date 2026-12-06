"use client";

import { useState } from "react";
import Image from "next/image";
import FilterTabs from "@/components/ui/FilterTabs";
import { clientLogos, sectorTabs, textClients } from "@/data/clients";
import styles from "./LogoWall.module.css";

/** Client logo wall with sector tabs; greyscale → colour on hover. Doc clients without a logo appear as text tiles. */
export default function LogoWall() {
  const [sector, setSector] = useState("all");
  const logos = clientLogos.filter((l) => sector === "all" || l.sector === sector);
  const texts = textClients.filter((t) => sector === "all" || t.sector === sector);
  const options = sectorTabs.map((t) => ({
    ...t,
    count: t.key === "all" ? clientLogos.length + textClients.length : clientLogos.filter((l) => l.sector === t.key).length + textClients.filter((c) => c.sector === t.key).length,
  }));

  return (
    <>
      <FilterTabs label="Sector" options={options} value={sector} onChange={setSector} />
      <ul className={styles.wall} aria-live="polite">
        {texts.map((t, i) => (
          <li key={`${sector}-${t.name}`} className={`${styles.tile} ${styles.text}`} style={{ "--i": Math.min(i, 12) }}>
            <span>{t.name}</span>
          </li>
        ))}
        {logos.map((l, i) => (
          <li key={`${sector}-${l.logo}`} className={styles.tile} style={{ "--i": Math.min(i + texts.length, 12) }}>
            <Image src={l.logo} alt={l.name} fill sizes="(max-width: 600px) 50vw, 220px" className={styles.logo} />
            <span className={styles.name}>{l.name}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
