"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelector = ["main .eyebrow", "main .v2-overline", "main h1", "main h2", "main .lead", "main .v2-section-lead", "main .v2-hero-copy > p", "main .v2-hero-media", "main .v2-proof-image", "main .v2-quality-image", "main .v2-history-image", "main .v2-map", "main .service-card", "main .v2-service-card", "main .benefit-card", "main .v2-team-grid > article", "main .team-grid > article", "main .v2-trust-card", "main .v2-trust-badges img", "main .v2-button", "main .v2-text-link", "main .button", "main .text-link", "main .v2-credential-strip"].join(", ");

export function SiteReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    targets.forEach((target, index) => {
      target.classList.add("reveal-item");
      target.style.setProperty("--reveal-delay", `${Math.min((index % 5) * 70, 280)}ms`);
      const bounds = target.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.94 && bounds.bottom > 0) target.classList.add("is-revealed"); else observer.observe(target);
    });
    document.documentElement.classList.add("reveal-enabled");
    return () => { observer.disconnect(); document.documentElement.classList.remove("reveal-enabled"); };
  }, [pathname]);
  return null;
}
