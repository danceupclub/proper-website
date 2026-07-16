"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function ApplicationForm({ role }: { role: "reinigungskraft" | "bereichsleitung" }) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const cleaner = role === "reinigungskraft";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSending(true); setError("");
    const response = await fetch("/api/bewerbung", { method: "POST", body: new FormData(form) });
    if (response.ok) router.push("/karriere/versand-erfolgreich");
    else {
      const data = await response.json().catch(() => null);
      setError(data?.message || "Die Bewerbung konnte nicht übermittelt werden.");
      setSending(false);
    }
  }

  return <form className="application-form" onSubmit={submit} aria-busy={sending}>
    <input type="hidden" name="role" value={role} />
    <fieldset><legend>1. Persönliche Angaben</legend><div className="field-grid"><label>Vorname *<input name="firstName" autoComplete="given-name" required /></label><label>Nachname *<input name="lastName" autoComplete="family-name" required /></label>{cleaner && <label className="wide">Wohnort *<input name="city" autoComplete="address-level2" required /></label>}</div></fieldset>
    {cleaner && <fieldset><legend>2. Verfügbarkeit & Sprachen</legend><div className="field-grid"><label>Beschäftigungsart *<select name="employment" required defaultValue=""><option value="" disabled>Bitte wählen</option><option>Vollzeit</option><option>Teilzeit</option><option>Minijob</option></select></label><label>Frühester Start *<input name="startDate" type="date" required /></label><label className="wide">Sprachen *<select name="languages" multiple required size={5}><option>Deutsch</option><option>Français</option><option>العَرَبِيَّةَ</option><option>Türkçe</option><option>Русский</option><option>Polski</option><option>Italiano</option><option>Română</option><option>Ελληνικά</option></select><small>Mehrfachauswahl mit Strg/Cmd oder Umschalttaste.</small></label></div></fieldset>}
    <fieldset><legend>{cleaner ? "3" : "2"}. Voraussetzungen</legend><div className="field-grid"><label>Führerschein *<select name="drivingLicence" required defaultValue=""><option value="" disabled>Bitte wählen</option><option value="yes">Ja</option><option value="no">Nein</option></select></label>{cleaner && <label>Eigenes Auto *<select name="ownCar" required defaultValue=""><option value="" disabled>Bitte wählen</option><option value="yes">Ja</option><option value="no">Nein</option></select></label>}<label>Berufserfahrung in der Gebäudereinigung *<select name="experience" required defaultValue=""><option value="" disabled>Bitte wählen</option><option value="yes">Ja</option><option value="no">Nein</option></select></label></div>{!cleaner && <p className="form-screening-note">Für diese Position sind bestimmte Voraussetzungen erforderlich. Unser Team prüft Ihre Angaben und meldet sich bei Ihnen.</p>}</fieldset>
    {!cleaner && <fieldset><legend>3. Verfügbarkeit</legend><label>Frühester Start *<input name="startDate" type="date" required /></label></fieldset>}
    <fieldset><legend>{cleaner ? "4" : "4"}. Kontakt</legend><div className="field-grid"><label>E-Mail *<input name="email" type="email" autoComplete="email" required /></label><label>Telefon *<input name="phone" type="tel" autoComplete="tel" required /></label><label className="wide">Lebenslauf · optional · max. 2 MB<input name="cv" type="file" /></label><label className="wide">Möchten Sie uns noch etwas mitteilen?<textarea name="message" rows={4} /></label></div></fieldset>
    <label className="privacy-check"><input type="checkbox" name="privacy" required /><span>Ich habe die <Link href="/datenschutz">Datenschutzhinweise</Link> gelesen. *</span></label>
    {error && <p className="form-error" role="alert">{error} Alternativ erreichen Sie uns unter <a href="tel:+49681709490">0681 70 94 90</a>.</p>}
    <button className="button button-primary" type="submit" disabled={sending}>{sending ? "Wird gesendet …" : "Bewerbung abschicken"} <Send size={17}/></button>
  </form>;
}
