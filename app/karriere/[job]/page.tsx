import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ApplicationForm } from "@/components/ApplicationForm";

const roles = {
  reinigungskraft: {
    title: "Reinigungskraft (m/w/d)", meta: "Saarland · Teilzeit oder Minijob",
    benefits: ["Übertarifliche Bezahlung", "Teilzeit oder Minijob", "Kurzer Online-Bewerbungsprozess"],
    tasks: ["Unterhaltsreinigung"], profile: ["Zuverlässigkeit", "Spaß an der Arbeit"]
  },
  bereichsleitung: {
    title: "Bereichsleitung (m/w/d)", meta: "Saarland · Vollzeit",
    benefits: ["Übertarifliche Bezahlung", "Firmenwagen für maximale Flexibilität", "Kurzer Online-Bewerbungsprozess"],
    tasks: ["Führung und Koordination von Reinigungsteams", "Sicherstellung hoher Qualitätsstandards", "Kundenbetreuung und -beratung", "Optimierung von Arbeitsabläufen"],
    profile: ["Berufserfahrung in der Gebäudereinigung oder ähnlicher Branche", "Führungskompetenz", "Organisationstalent", "Zuverlässigkeit", "Eigeninitiative", "Führerschein Klasse B"]
  }
} as const;

type Job = keyof typeof roles;
type Props = { params: Promise<{ job: string }> };
export function generateStaticParams() { return Object.keys(roles).map((job) => ({ job })); }
export async function generateMetadata({params}: Props): Promise<Metadata> { const {job}=await params; const role=roles[job as Job]; return role ? {title: role.title, robots: {index:false,follow:true}} : {}; }

export default async function JobPage({params}: Props) {
  const {job}=await params; const role=roles[job as Job]; if(!role) notFound();
  return <main id="main"><PageHero eyebrow="Karriere bei proper" title={role.title} intro={role.meta}/><section className="section"><div className="container application-layout"><aside><Link className="text-link" href="/karriere">← Zur Karriereübersicht</Link><span className="job-status">[VACANCY STATUS TO BE CONFIRMED]</span><h2>Die Position</h2><h3>Das bieten wir</h3><ul>{role.benefits.map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul><h3>Aufgaben</h3><ul>{role.tasks.map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul><h3>Profil</h3><ul>{role.profile.map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul></aside><div><span className="eyebrow">Online-Bewerbung</span><h2>Bewerbung in wenigen Schritten</h2><ApplicationForm role={job as Job}/></div></div></section></main>;
}
