export type Service = {
  slug: string;
  title: string;
  short: string;
  image: string;
  intro?: string;
  benefits?: string[];
};

export const services: Service[] = [
  { slug: "hygieneartikel", title: "Hygieneartikel", short: "Sicher ausgestattet, bestens versorgt", image: "/assets/hygiene.png" },
  { slug: "bauendreinigung", title: "Bauendreinigung", short: "Kompetent & überzeugend", image: "/assets/bau.png", intro: "Wir unterscheiden bei der Bauendreinigung zwischen der Baugrobreinigung und der Baufeinreinigung.", benefits: ["Baugrobreinigung: Bauschutt und Restwerkstoffe entfernen", "Baufeinreinigung für den bezugsfertigen Zustand", "Fenster- und Bodenreinigung", "Einpflege der Bodenbeläge"] },
  { slug: "buero-unterhaltsreinigung", title: "Büro- & Unterhaltsreinigung", short: "Sauberkeit für den Alltag", image: "/assets/buero.png" },
  { slug: "glas-fensterreinigung", title: "Glas- & Fensterreinigung", short: "Klare Sicht garantiert", image: "/assets/glas.png" },
  { slug: "industriereinigung", title: "Industriereinigung", short: "Stark in jedem Bereich", image: "/assets/industrie.png" },
  { slug: "sonderreinigung", title: "Sonderreinigung", short: "Lösungen für Spezialfälle", image: "/assets/sonder.png" },
  { slug: "kehr-winterdienst", title: "Kehr- & Winterdienst", short: "Sicher durch jede Jahreszeit", image: "/assets/winter.png" },
  { slug: "schmutzfangmatten-service", title: "Schmutzfangmatten-Service", short: "Der erste Eindruck zählt", image: "/assets/matten.png" },
  { slug: "gruen-aussenanlagenpflege", title: "Grün- & Außenanlagenpflege", short: "Gepflegte Flächen, starker Eindruck", image: "/assets/gruenanlagen.png" },
  { slug: "hartbodenbehandlung", title: "Hartbodenbehandlung", short: "Glanz und Schutz vereint", image: "/assets/hartboden.png" },
  { slug: "teppichbodenreinigung", title: "Teppichbodenreinigung", short: "Frische bis in jede Faser", image: "/assets/teppich.png" },
];

export const team = [
  { name: "Michael Eppers", role: "Geschäftsführer", qualifications: "Diplom-Kaufmann · Gebäudereiniger-Meister · Staatlich geprüfter Desinfektor · Fachkraft für Qualitätsmanagement", image: "/assets/michael.jpg" },
  { name: "Nina Eppers-Arens", role: "Prokuristin · Kundenbetreuung", qualifications: "Gebäudereiniger-Meisterin · Staatlich geprüfte Desinfektorin", image: "/assets/nina.jpg" },
  { name: "Dirk Gross", role: "Leitung Sonder- und Glasreinigung · Kundenbetreuung", qualifications: "Gebäudereiniger-Meister", image: "/assets/dirk.jpg" },
  { name: "Dr. Christina Zimmer", role: "Qualitätssicherung · Hygieneschulungen · Prokuristin", qualifications: "Diplom-Biologin", image: "/assets/christina.jpg" },
];

export const cities = ["Saarbrücken", "Völklingen", "Saarlouis", "Dillingen", "Lebach", "Neunkirchen", "Homburg", "St. Ingbert", "Blieskastel", "Bexbach", "Püttlingen", "Sulzbach", "Heusweiler", "Kleinblittersdorf", "Riegelsberg", "Ottweiler", "Eppelborn", "Illingen", "Merchweiler", "Schiffweiler", "Spiesen-Elversberg"];
