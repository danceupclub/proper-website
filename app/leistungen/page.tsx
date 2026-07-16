import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Leistungen",
  description: "Gebäudereinigung, Unterhaltsreinigung, Glasreinigung, Industriereinigung und weitere professionelle Reinigungsleistungen im Saarland.",
  alternates: { canonical: "/leistungen" },
};

export default function ServicesPage() {
  return <main id="main">
    <PageHero eyebrow="Gebäudedienstleistungen" title="Professionelle Reinigungslösungen für Ihr Objekt" intro="Als familiengeführter Meisterbetrieb decken wir das gesamte Spektrum unseres Handwerks ab – mit persönlicher Beratung, qualifizierten Teams und klaren Qualitätsprozessen." />
    <section className="section"><div className="container"><div className="section-head"><div><span className="eyebrow">Unser Leistungsspektrum</span><h2>Von der täglichen Pflege bis zum Spezialeinsatz</h2></div><p>Jede Zusammenarbeit beginnt mit einer Bestandsaufnahme. Erst dann definieren wir Leistungen, Intervalle und Qualitätsziele.</p></div><div className="service-grid">{services.map((service) => <ServiceCard key={service.slug} service={service} />)}</div></div></section>
    <section className="cta-band"><div className="container cta-inner"><div><h2>Welche Leistung passt zu Ihrem Objekt?</h2><p>Wir beraten Sie persönlich und ohne vorgefertigte Standardpakete.</p></div><Link className="button button-primary" href="/angebot-anfordern">Angebot anfordern <ArrowRight size={17} /></Link></div></section>
  </main>;
}
