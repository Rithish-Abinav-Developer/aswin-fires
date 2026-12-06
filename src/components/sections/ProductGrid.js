"use client";

import { useState } from "react";
import Image from "next/image";
import { Images } from "lucide-react";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Gallery from "@/components/ui/Gallery";
import styles from "./ProductGrid.module.css";

/** Product category cards (photo, description, Enquire) with a photo gallery modal per category. */
export default function ProductGrid({ categories }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <ul className={styles.grid}>
        {categories.map((c, i) => (
          <li key={c.id} className={`card ${styles.card} ${i % 3 === 0 ? styles.wide : ""}`} data-aos="fade-up" data-aos-delay={Math.min((i % 3) * 100, 600)}>
            <div className={`card-media ${styles.media}`}>
              <Image src={c.image.src} alt={c.image.alt} fill sizes="(max-width: 760px) 100vw, 50vw" className={styles.img} />
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className={styles.body}>
              <span className={styles.icon}>
                <Icon name={c.icon} size={22} />
              </span>
              <h2 className={`h3 ${styles.title}`}>{c.title}</h2>
              <p className="muted">{c.text}</p>
              <div className={styles.actions}>
                <Button href="/get-a-quote" label="Enquire" />
                {c.gallery.length > 0 && (
                  <button type="button" className={styles.galleryBtn} onClick={() => setOpen(c)} aria-haspopup="dialog">
                    <Images size={18} aria-hidden="true" /> View gallery ({c.gallery.length + 1})
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Modal open={!!open} onClose={() => setOpen(null)} label={open ? `${open.title} – photo gallery` : ""}>
        {open && (
          <div>
            <Gallery key={open.id} images={[open.image, ...open.gallery]} />
            <div className={styles.modalFoot}>
              <h2 className="h3">{open.title}</h2>
              <Button href="/get-a-quote" label="Enquire" />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
