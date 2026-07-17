import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsentBanner } from "@/components/ConsentBanner";
import { SiteReveal } from "@/components/SiteReveal";

export const metadata: Metadata = {
  metadataBase: new URL("https://proper.de"),
  title: { default: "proper Gebäudereinigung | Saarland", template: "%s | proper Gebäudereinigung" },
  description: "Professionelle Gebäudereinigung im Saarland. Familiengeführter Meisterbetrieb seit 1978.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "proper Gebäudereinigung GmbH",
    title: "proper Gebäudereinigung | Saarland",
    description: "Professionelle Gebäudereinigung im Saarland. Familiengeführter Meisterbetrieb seit 1978.",
    images: [{ url: "/assets/objektleitung.jpg", width: 1200, height: 800, alt: "Team der proper Gebäudereinigung im Saarland" }],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "proper Gebäudereinigung GmbH",
  url: "https://proper.de",
  logo: "https://proper.de/assets/logo-proper.png",
  telephone: "+49681709490",
  email: "info@proper.de",
  foundingDate: "1978",
  address: { "@type": "PostalAddress", streetAddress: "Theresienstraße 5", postalCode: "66128", addressLocality: "Saarbrücken-Gersweiler", addressCountry: "DE" },
  areaServed: { "@type": "State", name: "Saarland" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>
        <a className="skip-link" href="#main">Zum Inhalt springen</a>
        <Header />
        <SiteReveal />
        {children}
        <Footer />
        <ConsentBanner />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </body>
    </html>
  );
}
