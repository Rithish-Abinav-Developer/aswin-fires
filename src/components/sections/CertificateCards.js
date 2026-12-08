"use client";

import { useState } from "react";
import { Award, Eye, FileText } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { certificates } from "@/data/certificates";
import styles from "./CertificateCards.module.css";

/** PDF certificate cards: "View Certificate" (new tab) + "Preview" (modal iframe). `limit` shows the first N. */
export default function CertificateCards({ dark, limit }) {
  const list = limit ? certificates.slice(0, limit) : certificates;
  const [preview, setPreview] = useState(null);
  return (
    <>
      <ul className={`${styles.grid} ${dark ? styles.dark : ""}`}>
        {list.map((c, i) => (
          <li key={c.file} className={`card ${styles.card}`} data-aos="fade-up" data-aos-delay={Math.min((i % 4) * 100, 600)}>
            <div className={styles.top}>
              <span className={styles.icon}>
                <Award size={26} strokeWidth={1.5} aria-hidden="true" />
              </span>
              {c.year && <span className={styles.year}>{c.year}</span>}
            </div>
            <p className={styles.kind}>
              <FileText size={14} aria-hidden="true" /> Client document · PDF
            </p>
            <h3 className={styles.title}>{c.title}</h3>
            <div className={styles.actions}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className={`link-u ${styles.view}`}>
                View Certificate
              </a>
              <button type="button" className={styles.preview} onClick={() => setPreview(c)} aria-haspopup="dialog">
                <Eye size={16} aria-hidden="true" /> Preview
              </button>
            </div>
          </li>
        ))}
      </ul>

      <Modal open={!!preview} onClose={() => setPreview(null)} label={preview ? `${preview.title} certificate preview` : ""} size="doc">
        {preview && (
          <>
            <div className={styles.docHead}>
              <p className={styles.docTitle}>{preview.title}</p>
              <Button href={preview.href} label="Open in new tab" variant="secondary" />
            </div>
            <iframe src={`${preview.href}#view=FitH`} title={`${preview.title} – certificate PDF`} className={styles.frame} />
          </>
        )}
      </Modal>
    </>
  );
}
