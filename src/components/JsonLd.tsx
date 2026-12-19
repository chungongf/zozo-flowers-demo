import { BUSINESS } from "@/lib/site";
import { SITE_URL, withBasePath } from "@/lib/paths";

export function FloristJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["Florist", "LocalBusiness"],
    name: BUSINESS.name,
    description: BUSINESS.metaDescription,
    url: `${SITE_URL}/`,
    telephone: BUSINESS.phoneTel,
    email: BUSINESS.email,
    image: `${SITE_URL}${withBasePath("/images/hero-bouquet.webp")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.56592,
      longitude: -81.18059,
    },
    areaServed: [
      "East Orlando",
      "UCF",
      "Alafaya",
      "Waterford Lakes",
      "Oviedo",
      "Winter Park",
      "Downtown Orlando",
      "Orlando, FL",
    ],
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
