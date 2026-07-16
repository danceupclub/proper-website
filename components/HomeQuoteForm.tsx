"use client";

import { ArrowLeft, ArrowRight, Check, Paperclip, Send } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { services } from "@/lib/data";

const objectTypes = ["Büro / Verwaltung", "Praxis / Gesundheit", "Industrie / Produktion", "Schule / öffentliche Einrichtung", "Einzelhandel", "Sonstiges"];

const initialValues = {
  objectType: "",
  service: "",
  postal: "",
  city: "",
  area: "",
  message: "",
  company: "",
  name: "",
  phone: "",
  email: "",
};

export function HomeQuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const stepHeadingRef = useRef<HTMLElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(initialValues);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (step > 1) stepHeadingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  function update(name: keyof typeof initialValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function nextStep() {
    if (!formRef.current?.reportValidity()) return;
    setError("");
    setStep((current) => Math.min(3, current + 1));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current?.reportValidity()) return;

    setSending(true);
    setError("");
    const payload = new FormData();
    Object.entries(values).forEach(([key, value]) => payload.append(key, value));
    payload.append("privacy", "accepted");
    if (attachment) payload.append("attachment", attachment);

    try {
      const response = await fetch("/api/anfrage", { method: "POST", body: payload });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.message || "Die Anfrage konnte nicht gesendet werden.");
      setDone(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Die Anfrage konnte nicht gesendet werden. Bitte rufen Sie uns an.");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="home-form-success" role="status">
        <span><Check size={24} /></span>
        <h3>Vielen Dank für Ihre Anfrage.</h3>
        <p>Ihre Angaben wurden übermittelt. Unser Team meldet sich persönlich bei Ihnen zurück.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className="home-quote-form" onSubmit={submit} aria-busy={sending}>
      <ol className="home-form-steps" aria-label="Fortschritt der Angebotsanfrage">
        {["Objekt & Leistung", "Standort & Fläche", "Kontaktdaten"].map((label, index) => {
          const number = index + 1;
          return <li key={label} className={number === step ? "is-active" : number < step ? "is-complete" : ""} aria-current={number === step ? "step" : undefined}><b>{number < step ? <Check size={15} aria-hidden /> : number}</b><small>{label}</small></li>;
        })}
      </ol>

      <div className="home-form-step-copy"><span>Schritt {step} von 3</span><strong ref={stepHeadingRef} tabIndex={-1}>{step === 1 ? "Was dürfen wir für Sie reinigen?" : step === 2 ? "Wo befindet sich Ihr Objekt?" : "Wie erreichen wir Sie?"}</strong></div>

      {step === 1 && <fieldset className="home-form-grid home-form-fieldset">
        <legend className="sr-only">Objekt und gewünschte Leistung</legend>
        <label className="home-form-wide">Objektart *<select required name="objectType" value={values.objectType} onChange={(event) => update("objectType", event.target.value)}><option value="" disabled>Bitte wählen</option>{objectTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="home-form-wide">Gewünschte Leistung *<select required name="service" value={values.service} onChange={(event) => update("service", event.target.value)}><option value="" disabled>Bitte wählen</option>{services.map((service) => <option key={service.slug} value={service.slug}>{service.title}</option>)}</select></label>
      </fieldset>}

      {step === 2 && <fieldset className="home-form-grid home-form-fieldset">
        <legend className="sr-only">Standort, Fläche und Objektbeschreibung</legend>
        <label>Postleitzahl *<input required name="postal" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" placeholder="66128" value={values.postal} onChange={(event) => update("postal", event.target.value)} /></label>
        <label>Ort *<input required name="city" autoComplete="address-level2" value={values.city} onChange={(event) => update("city", event.target.value)} /></label>
        <label className="home-form-wide">Ungefähre Fläche *<input required name="area" placeholder="z. B. 1.200 m²" value={values.area} onChange={(event) => update("area", event.target.value)} /></label>
        <label className="home-form-wide">Nachricht *<textarea required name="message" rows={4} placeholder="Beschreiben Sie kurz Objekt, Rhythmus und besondere Anforderungen." value={values.message} onChange={(event) => update("message", event.target.value)} /></label>
        <label className="home-upload home-form-wide"><Paperclip size={18} /><span><strong>Leistungsverzeichnis oder Fotos</strong><small>PDF, JPG oder PNG · optional · max. 10 MB</small></span><input name="attachment" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => setAttachment(event.target.files?.[0] || null)} /></label>
      </fieldset>}

      {step === 3 && <fieldset className="home-form-grid home-form-fieldset">
        <legend className="sr-only">Kontakt- und Firmendaten</legend>
        <label>Firma *<input required name="company" autoComplete="organization" value={values.company} onChange={(event) => update("company", event.target.value)} /></label>
        <label>Ansprechpartner *<input required name="name" autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label>Telefon *<input required name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} /></label>
        <label>E-Mail *<input required name="email" type="email" autoComplete="email" value={values.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label className="home-privacy home-form-wide"><input required name="privacy" type="checkbox" /><span>Ich habe die <a href="/datenschutz">Datenschutzhinweise</a> gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu. *</span></label>
      </fieldset>}

      {error && <p ref={errorRef} className="home-form-error" role="alert" tabIndex={-1}>{error} Alternativ erreichen Sie uns unter <a href="tel:+49681709490">0681 70 94 90</a>.</p>}

      <div className="home-form-footer">
        {step > 1 ? <button className="home-form-back" type="button" onClick={() => setStep((current) => current - 1)}><ArrowLeft size={16} /> Zurück</button> : <p>Unverbindlich. Keine automatische Preisberechnung.</p>}
        {step < 3 ? <button className="button button-primary" type="button" onClick={nextStep}>Weiter <ArrowRight size={17} /></button> : <button className="button button-primary" type="submit" disabled={sending} aria-disabled={sending}>{sending ? "Wird gesendet …" : "Anfrage absenden"} <Send size={17} /></button>}
      </div>
    </form>
  );
}
