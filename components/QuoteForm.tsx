"use client";

import { Check, ChevronLeft, ChevronRight, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { services } from "@/lib/data";

const objectTypes = ["Büro", "Praxis", "Schule oder Kindergarten", "Industrie oder Produktion", "Einzelhandel", "Mehrfamilienhaus", "Sonstiges"];

export function QuoteForm({ compact = false, application = false }: { compact?: boolean; application?: boolean }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const max = application || compact ? 1 : 4;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }
  if (done) return <div className="form-success" role="status"><span><Check /></span><h2>Vielen Dank für Ihre Nachricht.</h2><p>Unser Team meldet sich persönlich bei Ihnen zurück.</p></div>;

  return (
    <form className="quote-form" onSubmit={submit}>
      {!compact && !application && <div className="form-progress" aria-label={`Schritt ${step} von 4`}><span style={{ width: `${step * 25}%` }} /></div>}
      {!compact && !application && <p className="step-label">Schritt {step} von 4</p>}

      {application ? (
        <fieldset>
          <legend>Kurzbewerbung</legend>
          <div className="field-grid"><label>Vor- und Nachname<input required name="name" autoComplete="name" /></label><label>Telefon<input required name="phone" type="tel" autoComplete="tel" /></label></div>
          <div className="field-grid"><label>E-Mail<input required name="email" type="email" autoComplete="email" /></label><label>Gewünschte Position<select name="position"><option>Reinigungskraft</option><option>Bereichsleitung</option><option>Initiativbewerbung</option></select></label></div>
          <label>Kurze Nachricht<textarea name="message" rows={4} /></label>
        </fieldset>
      ) : compact ? (
        <fieldset>
          <legend>Wie können wir Ihnen helfen?</legend>
          <div className="field-grid"><label>Firma<input name="company" autoComplete="organization" /></label><label>Ansprechpartner<input required name="name" autoComplete="name" /></label></div>
          <div className="field-grid"><label>E-Mail<input required type="email" name="email" autoComplete="email" /></label><label>Telefon<input name="phone" type="tel" autoComplete="tel" /></label></div>
          <label>Nachricht<textarea required name="message" rows={5} /></label>
        </fieldset>
      ) : (
        <>
          {step === 1 && <fieldset><legend>Um welche Objektart geht es?</legend><div className="choice-grid">{objectTypes.map((item) => <label className="choice" key={item}><input required type="radio" name="objectType" value={item} /><span>{item}</span></label>)}</div></fieldset>}
          {step === 2 && <fieldset><legend>Welche Leistungen benötigen Sie?</legend><p className="field-help">Mehrfachauswahl möglich</p><div className="choice-grid service-choices">{services.map((item) => <label className="choice" key={item.slug}><input type="checkbox" name="services" value={item.title} /><span>{item.title}</span></label>)}</div></fieldset>}
          {step === 3 && <fieldset><legend>Angaben zu Ihrem Objekt</legend><div className="field-grid"><label>Postleitzahl<input required name="postal" inputMode="numeric" autoComplete="postal-code" /></label><label>Ort<input required name="city" autoComplete="address-level2" /></label></div><div className="field-grid"><label>Ungefähre Fläche<input name="area" placeholder="z. B. 1.200 m²" /></label><label>Reinigungsintervall<select name="frequency"><option>Bitte wählen</option><option>Täglich</option><option>Mehrmals wöchentlich</option><option>Wöchentlich</option><option>Einmalig</option><option>Noch offen</option></select></label></div><label>Gewünschter Starttermin<input name="start" type="date" /></label></fieldset>}
          {step === 4 && <fieldset><legend>Ihre Kontaktdaten</legend><div className="field-grid"><label>Firma<input required name="company" autoComplete="organization" /></label><label>Ansprechpartner<input required name="name" autoComplete="name" /></label></div><div className="field-grid"><label>Telefon<input required name="phone" type="tel" autoComplete="tel" /></label><label>E-Mail<input required name="email" type="email" autoComplete="email" /></label></div><label>Nachricht<textarea name="message" rows={4} /></label></fieldset>}
        </>
      )}
      <label className="privacy-check"><input required type="checkbox" /> <span>Ich habe die <a href="/datenschutz">Datenschutzhinweise</a> gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu.</span></label>
      <div className="form-actions">
        {max > 1 && step > 1 && <button className="button button-ghost" type="button" onClick={() => setStep(step - 1)}><ChevronLeft size={18} /> Zurück</button>}
        {max > 1 && step < max ? <button className="button button-primary" type="button" onClick={() => setStep(step + 1)}>Weiter <ChevronRight size={18} /></button> : <button className="button button-primary" type="submit">{application ? "Bewerbung senden" : "Anfrage absenden"} <Send size={17} /></button>}
      </div>
      <p className="form-note">Unverbindlich. Persönliche Rückmeldung durch unser Team.</p>
    </form>
  );
}
