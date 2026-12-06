import Logo from "@/components/ui/Logo";
import styles from "./Preloader.module.css";

// Inline script runs before paint: shows the preloader once per session, skips it afterwards.
// It adds a <style> to <head> rather than touching React-rendered attributes (e.g. <html class>),
// so the server HTML and the client's first render stay identical during hydration.
const script = `try{if(sessionStorage.getItem('af-pl')){var s=document.createElement('style');s.textContent=':root{--pl:0s!important}.preloader{display:none!important}';document.head.appendChild(s)}else{sessionStorage.setItem('af-pl','1')}}catch(e){}`;

/** Dark screen with logo and accent progress line (~1.2s, CSS-only, once per session). */
export default function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className={`${styles.preloader} preloader`} aria-hidden="true">
        <div className={styles.inner}>
          <Logo size="lg" />
          <span className={styles.bar}>
            <span />
          </span>
        </div>
      </div>
    </>
  );
}
