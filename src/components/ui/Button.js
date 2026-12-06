import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Button / CTA link.
 * variant: primary (accent fill) · secondary (outline) · light (outline on dark) · white
 * Pass `href` for links (tel:, https:, or internal routes) or `type` for <button>.
 */
export default function Button({ href, label, children, variant = "primary", whatsapp, className = "", type, onClick, ...rest }) {
  const isTel = href?.startsWith("tel:");
  const isExternal = href?.startsWith("http");
  const isWa = whatsapp || href?.includes("wa.me");
  const cls = `btn btn--${variant} ${className}`.trim();

  const content = (
    <>
      {isWa && <WhatsAppIcon size={18} />}
      {isTel && <Phone size={17} aria-hidden="true" />}
      <span>{children || label}</span>
      {!isWa && !isTel && <ArrowRight className="btn-arrow" size={18} aria-hidden="true" />}
    </>
  );

  if (!href) {
    return (
      <button type={type || "button"} className={cls} onClick={onClick} {...rest}>
        {content}
      </button>
    );
  }
  if (isTel || isExternal || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        className={cls}
        {...(isExternal || href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

/** Renders a list of CTA objects ({label, href}) as a button row. */
export function ButtonRow({ buttons, first = "primary", rest = "secondary", className = "" }) {
  return (
    <div className={`btn-row ${className}`}>
      {buttons.map((b, i) => (
        <Button key={b.label} href={b.href} label={b.label} whatsapp={b.whatsapp} variant={i === 0 ? first : rest} />
      ))}
    </div>
  );
}
