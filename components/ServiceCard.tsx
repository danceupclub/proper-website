import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/data";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <Link className="service-image" href={`/leistungen/${service.slug}`} tabIndex={-1} aria-hidden>
        <Image src={service.image} alt="" fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      </Link>
      <div className="service-card-body">
        <h3><Link href={`/leistungen/${service.slug}`}>{service.title}</Link></h3>
        <p>{service.short}</p>
        <Link className="text-link" href={`/leistungen/${service.slug}`}>Mehr erfahren <ArrowRight size={17} /></Link>
      </div>
    </article>
  );
}
