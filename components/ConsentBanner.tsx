"use client";

import { useEffect, useState } from "react";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [details, setDetails] = useState(false);
  const [statistics, setStatistics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => setVisible(!localStorage.getItem("proper-consent")), []);

  function save(preferences: { necessary: true; statistics: boolean; marketing: boolean }) {
    localStorage.setItem("proper-consent", JSON.stringify(preferences));
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <aside className="consent" aria-labelledby="consent-title">
      <div>
        <span className="eyebrow">Datenschutz</span>
        <h2 id="consent-title">Ihre Privatsphäre. Ihre Entscheidung.</h2>
        <p>Wir verwenden technisch notwendige Speicherungen. Statistik- oder Marketingdienste werden erst nach Ihrer ausdrücklichen Einwilligung aktiviert.</p>
        <div className="consent-details" id="consent-details" hidden={!details}><label><input type="checkbox" checked disabled /> Notwendig</label><label><input type="checkbox" checked={statistics} onChange={(event) => setStatistics(event.target.checked)} /> Statistik</label><label><input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} /> Marketing</label></div>
      </div>
      <div className="consent-actions">
        <button className="button button-ghost" aria-expanded={details} aria-controls="consent-details" onClick={() => setDetails(!details)}>{details ? "Einstellungen schließen" : "Einstellungen"}</button>
        {details && <button className="button button-secondary" onClick={() => save({ necessary: true, statistics, marketing })}>Auswahl speichern</button>}
        <button className="button button-secondary" onClick={() => save({ necessary: true, statistics: false, marketing: false })}>Nur notwendige</button>
        <button className="button button-primary" onClick={() => save({ necessary: true, statistics: true, marketing: true })}>Alle akzeptieren</button>
      </div>
    </aside>
  );
}
