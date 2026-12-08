import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { EstimateForm } from "./estimate-form";
import { JsonLd } from "./json-ld";
import { absoluteUrl, buildBreadcrumbJsonLd, buildServiceJsonLd, openGraphSite, siteConfig } from "@/lib/site";

type Guide = { city: "Fresno" | "Sanger"; title: string; description: string; intro: string };

export function cityGuideMetadata(guide: Guide): Metadata {
  const url = absoluteUrl(`/service-areas/${guide.city.toLowerCase()}`);
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { ...openGraphSite, url, title: guide.title, description: guide.description },
    twitter: { card: "summary", title: guide.title, description: guide.description },
  };
}

export function CityServiceGuide({ guide, children }: { guide: Guide; children: ReactNode }) {
  const path = `/service-areas/${guide.city.toLowerCase()}`;
  return (
    <main className="section">
      <JsonLd data={[
        buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Service areas", path: "/service-areas" }, { name: guide.city, path }]),
        buildServiceJsonLd({ path, name: guide.title, description: guide.description, serviceType: "Pest control", city: guide.city }),
      ]} />
      <Link href="/service-areas">← All service areas</Link>
      <h1 className="content-subhead">{guide.title}</h1>
      <p className="section-intro">{guide.intro}</p>
      <div className="action-row">
        <a className="button button-primary" href="#estimate">Request an estimate</a>
        <a className="button button-plain" href={siteConfig.phoneHref}>Call {siteConfig.phoneDisplay}</a>
        <a className="button button-plain" href={`sms:${siteConfig.phoneE164}`}>Text us</a>
      </div>
      {children}
      <section id="estimate">
        <h2 className="content-subhead">Request a {guide.city} pest control estimate</h2>
        <p className="section-copy">Tell us what you saw and where. For scheduling, call {siteConfig.phoneDisplay} during business hours ({siteConfig.hours.display}).</p>
        <EstimateForm />
      </section>
    </main>
  );
}
