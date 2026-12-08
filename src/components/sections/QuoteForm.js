"use client";

// UI-only forms: nothing is validated, stored or sent. Submitting navigates to /thank-you.
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, UploadCloud } from "lucide-react";
import Button from "@/components/ui/Button";
import { quoteForm, callbackForm, contactForm } from "@/data/contact";
import { careersPage } from "@/data/careers";
import { siteConfig } from "@/data/siteConfig";
import { searchParamStore } from "@/lib/hashStore";
import { scrollToTarget } from "@/lib/lenis";
import styles from "./Form.module.css";

const [subType, getType, getTypeServer] = searchParamStore("type");

function useThankYou() {
  const router = useRouter();
  return (e) => {
    e.preventDefault();
    router.push("/thank-you");
  };
}

/* ── Field primitives ─────────────────────────────────────────── */
export function Field({ label, name, type = "text", required, textarea, autoComplete, dark, ...rest }) {
  const id = useId();
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className={`${styles.field} ${dark ? styles.dark : ""} ${textarea ? styles.area : ""}`}>
      <Tag id={id} name={name} type={textarea ? undefined : type} placeholder=" " required={required} autoComplete={autoComplete} rows={textarea ? 5 : undefined} className={styles.input} {...rest} />
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && (
          <span className={styles.req} aria-hidden="true">
            *
          </span>
        )}
      </label>
    </div>
  );
}

function SelectField({ label, name, options, required, value, onChange, dark }) {
  const id = useId();
  return (
    <div className={`${styles.field} ${styles.select} ${dark ? styles.dark : ""}`}>
      <select id={id} name={name} required={required} value={value} onChange={onChange} className={styles.input}>
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <label htmlFor={id} className={`${styles.label} ${styles.floated}`}>
        {label}
        {required && (
          <span className={styles.req} aria-hidden="true">
            *
          </span>
        )}
      </label>
      <ChevronDown size={18} className={styles.chev} aria-hidden="true" />
    </div>
  );
}

function FileDrop({ label, note, accept, name }) {
  const id = useId();
  const [files, setFiles] = useState([]);
  const [over, setOver] = useState(false);
  return (
    <div className={styles.full}>
      <span className={styles.groupLabel}>{label}</span>
      <label
        htmlFor={id}
        className={`${styles.drop} ${over ? styles.over : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          setFiles([...e.dataTransfer.files].map((f) => f.name));
        }}
      >
        <UploadCloud size={28} strokeWidth={1.5} aria-hidden="true" />
        <span className={styles.dropMain}>{files.length ? files.join(", ") : "Drag & drop or browse files"}</span>
        <span className={styles.dropNote}>{note}</span>
        <input id={id} name={name} type="file" accept={accept} multiple className="sr-only" onChange={(e) => setFiles([...e.target.files].map((f) => f.name))} />
      </label>
    </div>
  );
}

/* ── Full quote form (Contact / Get a Quote) ─────────────────── */
export default function QuoteForm({ focusOnMount }) {
  const onSubmit = useThankYou();
  const type = useSyncExternalStore(subType, getType, getTypeServer);
  const [system, setSystem] = useState(null);
  const ref = useRef(null);
  const systemValue = system ?? (type === "survey" ? "Not sure" : "");

  useEffect(() => {
    if (!focusOnMount || !ref.current) return;
    const t = setTimeout(() => {
      scrollToTarget(ref.current);
      ref.current.querySelector("input")?.focus({ preventScroll: true });
    }, 400);
    return () => clearTimeout(t);
  }, [focusOnMount]);

  return (
    <form ref={ref} id="quote-form" className={styles.form} onSubmit={onSubmit} aria-labelledby="quote-form-title">
      <div className={styles.head}>
        <h2 id="quote-form-title" className="h3">
          {type === "survey" ? "Book a free site survey" : quoteForm.heading}
        </h2>
        <p className={styles.legend}>
          <span className={styles.req}>*</span> Required fields
        </p>
      </div>
      <div className={styles.grid}>
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Company / organisation" name="company" required autoComplete="organization" />
        <Field label="Phone / WhatsApp" name="phone" type="tel" required autoComplete="tel" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="City / site location" name="city" required autoComplete="address-level2" />
        <SelectField label="System required" name="system" required options={quoteForm.systemOptions} value={systemValue} onChange={(e) => setSystem(e.target.value)} />

        <fieldset className={`${styles.full} ${styles.radios}`}>
          <legend className={styles.groupLabel}>
            Project type<span className={styles.req}>*</span>
          </legend>
          <div className={styles.radioGrid}>
            {quoteForm.projectTypes.map((t, i) => (
              <label key={t} className={styles.radioCard}>
                <input type="radio" name="projectType" value={t} required defaultChecked={i === 0} />
                <span className={styles.radioDot} aria-hidden="true" />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles.full}>
          <Field label="Message / project details" name="message" textarea />
        </div>
        <FileDrop label="Drawings or BOQ" name="files" note={quoteForm.uploadNote} accept=".pdf,.dwg,.xls,.xlsx" />

        <label className={`${styles.full} ${styles.check}`}>
          <input type="checkbox" name="consent" required />
          <span className={styles.box} aria-hidden="true" />
          <span>
            {quoteForm.consent}
            {siteConfig.privacyPolicyUrl && (
              <>
                {" "}
                <Link href={siteConfig.privacyPolicyUrl} className="link-u">
                  Privacy policy
                </Link>
              </>
            )}
            <span className={styles.req}>*</span>
          </span>
        </label>
      </div>
      <Button type="submit" label={quoteForm.submitLabel} className={styles.submit} />
    </form>
  );
}

/* ── Contact page form: Name, Email, Phone, Location, Message ── */
export function ContactForm() {
  const onSubmit = useThankYou();
  const f = contactForm;
  return (
    <form className={styles.form} onSubmit={onSubmit} aria-labelledby="contact-form-title">
      <div className={styles.head}>
        <h2 id="contact-form-title" className="h3">
          {f.heading}
        </h2>
        <p className={styles.legend}>
          <span className={styles.req}>*</span> Required fields
        </p>
      </div>
      <div className={styles.grid}>
        <Field label={f.fields.name} name="name" required autoComplete="name" />
        <Field label={f.fields.email} name="email" type="email" required autoComplete="email" />
        <Field label={f.fields.phone} name="phone" type="tel" required autoComplete="tel" />
        <Field label={f.fields.location} name="location" autoComplete="address-level2" />
        <div className={styles.full}>
          <Field label={f.fields.message} name="message" textarea required />
        </div>
      </div>
      <Button type="submit" label={f.submitLabel} className={styles.submit} />
    </form>
  );
}

/* ── Short call-back form (Home closing CTA, on accent) ──────── */
export function CallbackForm() {
  const onSubmit = useThankYou();
  const [name, phone, company, requirement, message] = callbackForm.fields;
  return (
    <form className={`${styles.callback}`} onSubmit={onSubmit} aria-label="Request a call back">
      <Field label={name} name="name" required dark autoComplete="name" />
      <Field label={phone} name="phone" type="tel" required dark autoComplete="tel" />
      <Field label={company} name="company" dark autoComplete="organization" />
      <Field label={requirement} name="requirement" dark />
      <Field label={message} name="message" textarea rows={4} dark />
      <Button type="submit" label={callbackForm.submitLabel} variant="white" className={styles.cbSubmit} />
    </form>
  );
}

/* ── Careers application form ─────────────────────────────────── */
export function ApplicationForm() {
  const onSubmit = useThankYou();
  const [role, setRole] = useState("");
  return (
    <form className={styles.form} onSubmit={onSubmit} aria-labelledby="apply-title">
      <div className={styles.head}>
        <h2 id="apply-title" className="h3">
          {careersPage.formHeading}
        </h2>
        <p className={styles.legend}>
          <span className={styles.req}>*</span> Required fields
        </p>
      </div>
      <div className={styles.grid}>
        <Field label="Name" name="name" required autoComplete="name" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Location" name="location" required autoComplete="address-level2" />
        <SelectField label="Role of interest" name="role" required options={careersPage.roles.map((r) => r.title)} value={role} onChange={(e) => setRole(e.target.value)} />
        <Field label="Experience (years)" name="experience" type="number" min="0" inputMode="numeric" />
        <FileDrop label="CV upload" name="cv" note="PDF or DOC" accept=".pdf,.doc,.docx" />
      </div>
      <Button type="submit" label={careersPage.submitLabel} className={styles.submit} />
    </form>
  );
}
