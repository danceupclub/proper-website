import Link from "next/link";
import { Check } from "lucide-react";

export default function SuccessPage() { return <main id="main" className="success-page"><div><span><Check size={28}/></span><h1>Übermittlung erfolgreich!</h1><p>Vielen Dank für Ihre Nachricht.</p><p>Wir werden uns um Ihr Anliegen kümmern.</p><strong>Ihr proper-Team</strong><nav><Link className="button button-primary" href="/">Zur Startseite</Link><Link className="button button-ghost" href="/karriere">Weitere Stellen ansehen</Link><Link className="text-link" href="/kontakt">Unternehmen kontaktieren</Link></nav></div></main>; }
