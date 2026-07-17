import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FACEBOOK_URL } from "@/lib/social";

const columns = [
  { title: "Leistungen", links: [["Büro- und Unterhaltsreinigung", "/leistungen/buero-unterhaltsreinigung"], ["Glas- und Fensterreinigung", "/leistungen/glas-fensterreinigung"], ["Industriereinigung", "/leistungen/industriereinigung"], ["Sonderreinigung", "/leistungen/sonderreinigung"], ["Winterdienst", "/leistungen/kehr-winterdienst"]] },
  { title: "Unternehmen", links: [["Über proper", "/unternehmen"], ["Qualität", "/qualitaet"], ["Nachhaltigkeit", "/nachhaltigkeit"], ["Ansprechpartner", "/ansprechpartner"], ["Karriere", "/karriere"]] },
  { title: "Service & Rechtliches", links: [["Angebot anfordern", "/angebot-anfordern"], ["Kontakt", "/kontakt"], ["Einsatzgebiete", "/einsatzgebiete"], ["Impressum", "/impressum"], ["Datenschutz", "/datenschutz"], ["Cookie-Einstellungen", "/cookie-einstellungen"], ["Hinweisgebersystem", "/hinweisgebersystem"]] },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top footer-top-extended container">
        <div className="footer-brand">
          <Image src="/assets/logo-proper.png" alt="proper Gebäudereinigung" width={156} height={65} />
          <p>Tradition, Qualität und moderne Gebäudedienstleistungen im gesamten Saarland.</p>
          <div className="footer-contact-compact"><p><MapPin size={16} /> Theresienstraße 5<br />66128 Saarbrücken-Gersweiler</p><a href="tel:+49681709490"><Phone size={16} /> 0681 70 94 90</a><a href="mailto:info@proper.de"><Mail size={16} /> info@proper.de</a>{FACEBOOK_URL ? <a className="footer-social-link" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="proper auf Facebook"><FacebookIcon /> Facebook</a> : null}</div>
        </div>
        {columns.map((column) => <div key={column.title}><h2>{column.title}</h2><nav>{column.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav></div>)}
      </div>
      <div className="footer-badges container" aria-label="Mitgliedschaften und Zertifizierungen">
        {[["/assets/badge-hwk.jpg", "Mitglied Handwerkskammer des Saarlandes"], ["/assets/badge-qualitaet.jpg", "Qualitätsverbund Gebäudedienste"], ["/assets/badge-meister.jpg", "Meisterbetrieb Gebäudereiniger-Handwerk"], ["/assets/badge-verband.jpg", "Mitglied Die Gebäudedienstleister"]].map(([src, alt]) => <Image key={src} src={src} alt={alt} width={184} height={52} />)}
      </div>
      <div className="footer-bottom container"><p>© {new Date().getFullYear()} proper Gebäudereinigung GmbH. Alle Rechte vorbehalten.</p><p>Familiengeführt seit 1978 · Meisterbetrieb im Saarland</p></div>
    </footer>
  );
}

function FacebookIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.7 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H8v3.1h2.6v8h3.1Z" /></svg> }
