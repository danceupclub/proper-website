import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Leaf, MapPin, Phone, ShieldCheck, UsersRound } from "lucide-react";
import { HomeQuoteForm } from "@/components/HomeQuoteForm";
import { services, team } from "@/lib/data";

const credentials = ["Seit 1978", "Meisterbetrieb", "Regional im Saarland", "Persönliche Ansprechpartner"];

const trustPoints = [["45+", "Jahre Erfahrung"], ["98 %", "Kundenzufriedenheit"], ["Meisterbetrieb", "im Gebäudereiniger-Handwerk"], ["Geprüfte", "Desinfektoren"], ["Keine", "Nachunternehmer"]];
const trustBadges = [["/assets/badge-hwk.jpg", "Mitglied Handwerkskammer des Saarlandes"], ["/assets/badge-qualitaet.jpg", "Qualitätsverbund Gebäudedienste"], ["/assets/badge-meister.jpg", "Meisterbetrieb Gebäudereiniger-Handwerk"], ["/assets/badge-verband.jpg", "Mitglied Die Gebäudedienstleister"]];
const mapCities = [["Saarbrücken", "saarbruecken"], ["Saarlouis", "saarlouis"], ["Neunkirchen", "neunkirchen"], ["Homburg", "homburg"], ["St. Ingbert", "st-ingbert"], ["Völklingen", "voelklingen"]] as const;

const featuredServiceSlugs = [
  "buero-unterhaltsreinigung",
  "glas-fensterreinigung",
  "industriereinigung",
  "sonderreinigung",
  "bauendreinigung",
  "kehr-winterdienst",
];

const featuredServices = featuredServiceSlugs
  .map((slug) => services.find((service) => service.slug === slug))
  .filter((service): service is (typeof services)[number] => Boolean(service));

export default function Home() {
  return (
    <main id="main" className="v2-home">
      <section className="v2-hero" aria-labelledby="v2-hero-title">
        <div className="v2-hero-grid">
          <div className="v2-hero-copy">
            <span className="v2-overline">proper Gebäudereinigung · Saarland</span>
            <h1 id="v2-hero-title">Wir machen<br /><em>sauber.</em></h1>
            <p>Kompetent, zuverlässig und gründlich: professionelle Büro- und Gebäudereinigung durch einen regionalen Meisterbetrieb.</p>
            <div className="v2-actions">
              <Link href="/angebot-anfordern" className="v2-button v2-button-green">Angebot anfordern <ArrowRight size={18} /></Link>
              <Link href="/leistungen" className="v2-button v2-button-line">Leistungen ansehen <ArrowRight size={18} /></Link>
            </div>
          </div>
          <div className="v2-hero-media">
            <Image src="/assets/team-hero.jpg" alt="Reinigungsteam von proper bei der Arbeit" fill priority sizes="(max-width: 800px) 100vw, 56vw" />
            <div className="v2-hero-caption"><span>01</span><p>Büro- und Gebäudereinigung<br />im gesamten Saarland</p></div>
          </div>
        </div>
        <div className="v2-credential-strip" aria-label="Unternehmensmerkmale">
          {credentials.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}
        </div>
      </section>

      <section className="v2-trust" aria-labelledby="v2-trust-title">
        <div className="v2-shell">
          <div className="v2-trust-head"><span className="v2-overline dark">Vertrauen &amp; Qualität</span><h2 id="v2-trust-title">Erfahrung, Qualität und Verantwortung.</h2></div>
          <div className="v2-trust-grid">{trustPoints.map(([value, label]) => <article className="v2-trust-card" key={label}><strong>{value}</strong><span>{label}</span></article>)}</div>
          <div className="v2-trust-badges"><p>Mitgliedschaften &amp; Qualitätsnachweise</p><div>{trustBadges.map(([src, alt]) => <Image key={src} src={src} alt={alt} width={210} height={72} />)}</div></div>
        </div>
      </section>

      <section className="v2-section v2-intro">
        <div className="v2-shell v2-intro-grid">
          <div className="v2-section-index">01 / Leistungen</div>
          <div className="v2-section-title">
            <span className="v2-overline dark">Professionelle Gebäudedienstleistungen</span>
            <h2>Sauberkeit ist kein Standardpaket.</h2>
          </div>
          <p className="v2-section-lead">Von der regelmäßigen Unterhaltsreinigung bis zum Spezialeinsatz: proper verbindet handwerkliche Kompetenz mit persönlicher Betreuung.</p>
        </div>
        <div className="v2-shell v2-services">
          {featuredServices.map((service, index) => (
            <Link href={`/leistungen/${service.slug}`} className="v2-service-card" key={service.slug}>
              <div className="v2-service-card-image">
                <Image src={service.image} alt={service.title} fill sizes="(max-width: 800px) 100vw, (max-width: 1120px) 50vw, 33vw" />
              </div>
              <div className="v2-service-card-body">
                <span className="v2-service-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <ArrowRight size={21} aria-hidden />
              </div>
            </Link>
          ))}
        </div>
        <div className="v2-shell v2-services-action">
          <Link href="/leistungen" className="v2-button v2-button-navy">Alle Leistungen ansehen <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="v2-section v2-proof">
        <div className="v2-shell v2-proof-grid">
          <div className="v2-proof-image"><Image src="/assets/objektleitung.jpg" alt="Mitarbeiterinnen von proper am Firmenfahrzeug" fill sizes="(max-width: 800px) 100vw, 46vw" /></div>
          <div className="v2-proof-copy">
            <div className="v2-section-index light">02 / Warum proper</div>
            <span className="v2-overline">Regional. Qualifiziert. Persönlich.</span>
            <h2>Ein Partner, der Verantwortung sichtbar macht.</h2>
            <div className="v2-proof-list">
              <article><MapPin /><div><h3>Im Saarland verwurzelt</h3><p>Kurze Wege und persönliche Ansprechpartner aus der Region.</p></div></article>
              <article><ShieldCheck /><div><h3>Handwerkliche Kompetenz</h3><p>Gebäudereinigermeister und staatlich geprüfte Desinfektoren im Team.</p></div></article>
              <article><UsersRound /><div><h3>Direkte Zusammenarbeit</h3><p>Klare Zuständigkeiten und persönliche Betreuung für Ihr Objekt.</p></div></article>
              <article><Leaf /><div><h3>Bewusster Umgang</h3><p>Materialgerechte Reinigung und sorgfältiger Einsatz von Ressourcen.</p></div></article>
            </div>
            <Link href="/unternehmen" className="v2-text-link">Das Unternehmen kennenlernen <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="v2-section v2-quality">
        <div className="v2-shell v2-quality-grid">
          <div className="v2-quality-copy">
            <div className="v2-section-index">03 / Qualität</div>
            <span className="v2-overline dark">Nachvollziehbare Abläufe</span>
            <h2>Qualität beginnt mit einer klaren Vereinbarung.</h2>
            <p>Objekt, Nutzung und Anforderungen bilden die Grundlage. Von dort führen Planung, Ausführung und Kontrolle zu einem verlässlichen Prozess.</p>
            <ol>
              <li><span>01</span><div><strong>Verstehen</strong><small>Objekt und Anforderungen erfassen</small></div></li>
              <li><span>02</span><div><strong>Planen</strong><small>Leistungen und Zuständigkeiten festlegen</small></div></li>
              <li><span>03</span><div><strong>Prüfen</strong><small>Ergebnisse nachvollziehbar begleiten</small></div></li>
            </ol>
            <Link href="/qualitaet" className="v2-text-link">Mehr über Qualität <ArrowRight size={18} /></Link>
          </div>
          <div className="v2-quality-image">
            <Image src="/assets/892b0442-bdb8-4e8c-af03-1d932173497c.png" alt="Mitarbeiter von proper bei der digitalen Qualitätskontrolle mit einem Tablet" fill sizes="(max-width: 800px) calc(100vw - 40px), 52vw" />
          </div>
        </div>
      </section>

      <section className="v2-section v2-history">
        <div className="v2-shell v2-history-grid">
          <div className="v2-history-image"><Image src="/assets/norbert-michael.png" alt="Norbert Eppers und Michael Eppers" fill sizes="(max-width: 800px) 100vw, 46vw" /></div>
          <div className="v2-history-copy">
            <div className="v2-section-index">04 / Unternehmensgeschichte</div>
            <span className="v2-overline dark">Familienunternehmen im Saarland</span>
            <h2>Familientradition seit 1978.</h2>
            <p>proper verbindet die Erfahrung eines gewachsenen Familienunternehmens mit der fachlichen Kompetenz eines modernen Meisterbetriebs.</p>
            <ul>
              <li><span>01</span><strong>Seit 1978 im Saarland</strong></li>
              <li><span>02</span><strong>Geschäftsführung Michael Eppers</strong></li>
              <li><span>03</span><strong>Handwerkliche Qualifikation im Team</strong></li>
            </ul>
            <Link href="/unternehmensgeschichte" className="v2-text-link">Unternehmensgeschichte entdecken <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="v2-section v2-team">
        <div className="v2-shell">
          <div className="v2-team-head">
            <div><div className="v2-section-index">05 / Ansprechpartner</div><h2>Persönlich für Sie da.</h2></div>
            <p>Kompetenz hat bei proper einen Namen und ein Gesicht. Unser Team verbindet Fachwissen mit direkter Erreichbarkeit.</p>
          </div>
          <div className="v2-team-grid">
            {team.map((person, index) => <article key={person.name}>
              <div className="v2-person-image"><Image src={person.image} alt={person.name} fill sizes="(max-width: 600px) 100vw, 25vw" /></div>
              <span>0{index + 1}</span><h3>{person.name}</h3><p>{person.role}</p><small>{person.qualifications}</small>
            </article>)}
          </div>
          <Link href="/ansprechpartner" className="v2-text-link">Alle Ansprechpartner <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="v2-section v2-area">
        <div className="v2-shell v2-area-grid">
          <div className="v2-map">
            <Image src="/assets/saarland.png" alt="Karte des Saarlands" fill sizes="(max-width: 800px) 100vw, 45vw" />
            <div className="v2-map-markers" aria-hidden="true">
              {mapCities.map(([name, className]) => <span className={`v2-map-marker ${className}`} key={name}><i /><b>{name}</b></span>)}
            </div>
          </div>
          <div><div className="v2-section-index">06 / Einsatzgebiet</div><span className="v2-overline dark">Nähe, die zählt</span><h2>Im Saarland schnell vor Ort.</h2><p>proper ist regional organisiert und betreut gewerbliche sowie institutionelle Objekte im gesamten Saarland.</p><div className="v2-places"><span>Saarbrücken</span><span>Saarlouis</span><span>Neunkirchen</span><span>Homburg</span><span>St. Ingbert</span><span>Völklingen</span></div><Link href="/einsatzgebiete" className="v2-button v2-button-navy">Einsatzgebiet ansehen <ArrowRight size={18} /></Link></div>
        </div>
      </section>

      <section className="v2-section v2-quote" id="angebot">
        <div className="v2-shell v2-quote-grid">
          <div><div className="v2-section-index light">07 / Angebotsanfrage</div><span className="v2-overline">Der nächste Schritt</span><h2>Erzählen Sie uns von Ihrem Objekt.</h2><p>Mit einigen Angaben können wir Ihre Anfrage gezielt einordnen. Ein belastbares Angebot entsteht nach persönlicher Prüfung.</p><ul><li><Check size={17} /> Unverbindliche Anfrage</li><li><Check size={17} /> Persönliche Rückmeldung</li><li><Check size={17} /> Keine automatische Preisberechnung</li></ul><a className="v2-phone" href="tel:+49681709490"><Phone size={20} /><span>Oder direkt anrufen<strong>0681 70 94 90</strong></span></a></div>
          <HomeQuoteForm />
        </div>
      </section>
    </main>
  );
}
