import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/industries";
import styles from "./IndustryTiles.module.css";

/** 8 photo tiles in an editorial grid of varying sizes. */
export default function IndustryTiles() {
  return (
    <div className={styles.grid}>
      {industries.map((ind, i) => (
        <Link
          key={ind.id}
          href={`/industries#${ind.id}`}
          className={`${styles.tile} ${styles[`t${i}`]}`}
          data-aos="zoom-in"
          data-aos-delay={Math.min((i % 4) * 100, 600)}
        >
          <Image src={ind.image} alt={ind.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className={styles.img} />
          <div className={styles.shade} />
          <div className={styles.body}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <h3 className={styles.title}>{ind.tile}</h3>
            <p className={styles.systems}>{ind.systems.slice(0, 3).join(" · ")}</p>
          </div>
          <span className={styles.arrow} aria-hidden="true">
            <ArrowUpRight size={22} />
          </span>
        </Link>
      ))}
    </div>
  );
}
