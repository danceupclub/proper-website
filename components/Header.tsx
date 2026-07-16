"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  ["Leistungen", "/leistungen"],
  ["Qualität", "/qualitaet"],
  ["Unternehmen", "/unternehmen"],
  ["Einsatzgebiete", "/einsatzgebiete"],
  ["Karriere", "/karriere"],
  ["Kontakt", "/kontakt"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    if (open) document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function isActive(href: string) {
    return pathname === href || (href === "/leistungen" && pathname.startsWith("/leistungen/"));
  }

  return (
    <>
      <header className="site-header">
        <div className="header-utility"><span>Meisterbetrieb seit 1978</span><a href="mailto:info@proper.de">info@proper.de</a></div>
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="proper Startseite">
            <Image src="/assets/logo-proper.png" alt="proper Gebäudereinigung GmbH" width={156} height={65} priority />
          </Link>
          <nav className="desktop-nav" aria-label="Hauptnavigation">
            {navigation.map(([label, href]) => <Link key={href} href={href} className={isActive(href) ? "is-active" : ""} aria-current={isActive(href) ? "page" : undefined}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            <a className="phone-link" href="tel:+49681709490"><Phone size={17} aria-hidden /> 0681 70 94 90</a>
            <Link className="button button-primary header-cta" href="/angebot-anfordern">Angebot anfordern</Link>
            <button className="menu-button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Menü schließen" : "Menü öffnen"} onClick={() => setOpen(!open)}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
          <nav aria-label="Mobile Navigation">
            {navigation.map(([label, href]) => <Link key={href} href={href} tabIndex={open ? 0 : -1} className={isActive(href) ? "is-active" : ""} aria-current={isActive(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
          </nav>
          <Link className="button button-primary" href="/angebot-anfordern" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Angebot anfordern</Link>
        </div>
      </header>
      <div className="mobile-actionbar" aria-label="Schnellkontakt">
        <a href="tel:+49681709490"><Phone size={18} /> Anrufen</a>
        <Link href="/angebot-anfordern">Angebot anfordern</Link>
      </div>
    </>
  );
}
