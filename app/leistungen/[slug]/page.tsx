import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, FileSearch } from "lucide-react";
import { services } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} Saarland`,
    description: `${service.short}. proper Gebäudereinigung – Meisterbetrieb im Saarland.`,
    alternates: { canonical: `/leistungen/${service.slug}` },
    openGraph: { title: service.title, description: service.short, images: [service.image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const schema = [
    { "@context": "https://schema.org", "@type": "Service", name: service.title, provider: { "@type": "Organization", name: "proper Gebäudereinigung GmbH" }, areaServed: "Saarland", description: service.intro || service.short },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Startseite", item: "https://proper.de" }, { "@type": "ListItem", position: 2, name: "Leistungen", item: "https://proper.de/leistungen" }, { "@type": "ListItem", position: 3, name: service.title }] },
  ];
  return <main id="main">
    <section className="service-detail-hero"><div className="container service-detail-grid">
      <div><nav className="breadcrumbs breadcrumb-dark" aria-label="Brotkrumen"><Link href="/">Startseite</Link><span>/</span><Link href="/leistungen">Leistungen</Link><span>/</span><span>{service.title}</span></nav><span className="eyebrow">Professionelle Gebäudedienstleistung</span><h1>{service.title}</h1><p className="lead">{service.intro || service.short}</p>{service.benefits && <ul className="check-list">{service.benefits.map((benefit) => <li key={benefit}><Check size={18} /> {benefit}</li>)}</ul>}<Link href="/angebot-anfordern" className="button button-primary">Unverbindlich anfragen <ArrowRight size={17} /></Link></div>
      <div className="image"><Image src={service.image} alt={`${service.title} durch proper im Saarland`} fill priority sizes="(max-width: 760px) 100vw, 50vw" /></div>
    </div></section>
    {service.slug === "bauendreinigung" ? <section className="section"><div className="container split"><div><span className="eyebrow">Zwei Arbeitsstufen</span><h2>Vom Bauschutt bis zum bezugsfertigen Zustand</h2><p className="lead">Bei der Baugrobreinigung werden Bauschutt und Restwerkstoffe aus allen Räumen entfernt; anschließend wird das Gebäude zumeist trocken gereinigt.</p></div><div className="feature-list"><div className="feature-item"><span className="feature-icon">01</span><div><h3>Baugrobreinigung</h3><p>Bauschutt und Restwerkstoffe entfernen; das Gebäude anschließend zumeist trocken reinigen.</p></div></div><div className="feature-item"><span className="feature-icon">02</span><div><h3>Baufeinreinigung</h3><p>Fenster und Böden reinigen sowie Bodenbeläge einpflegen, um einen bezugsfertigen Zustand herzustellen.</p></div></div><div className="feature-item"><span className="feature-icon">03</span><div><h3>Für Bau und Renovierung</h3><p>Für Ein- und Mehrfamilienhäuser, Produktionshallen und Großbauten nach Bau- oder Renovierungsarbeiten.</p></div></div></div></div></section> : <section className="section"><div className="container"><div className="prose-card service-copy-placeholder"><FileSearch size={24}/><div><span className="eyebrow">Redaktioneller Hinweis</span><h2>Detailinhalt wird geprüft.</h2><p>Für diese Leistung liegt im bereitgestellten Quellenmaterial noch kein verifizierter Langtext vor. <strong>[DETAILED SERVICE COPY TO BE CONFIRMED]</strong></p></div></div></div></section>}
    <section className="cta-band"><div className="container cta-inner"><div><h2>Passendes Konzept statt Standardlösung</h2><p>Wir sehen uns Ihr Objekt an und erstellen ein unverbindliches Angebot.</p></div><Link href="/angebot-anfordern" className="button button-primary">Angebot anfordern <ArrowRight size={17} /></Link></div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </main>;
}
