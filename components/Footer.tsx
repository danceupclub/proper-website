import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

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
          <div className="footer-contact-compact"><p><MapPin size={16} /> Theresienstraße 5<br />66128 Saarbrücken-Gersweiler</p><a href="tel:+49681709490"><Phone size={16} /> 0681 70 94 90</a><a href="mailto:info@proper.de"><Mail size={16} /> info@proper.de</a></div>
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
