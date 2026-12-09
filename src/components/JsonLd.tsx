import { site } from "@/lib/site";
import { heroPhoto } from "@/lib/data";

export function HomeAndConstructionBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phoneDisplay,
    email: site.email,
    image: {
      "@type": "ImageObject",
      url: heroPhoto.src,
      caption: heroPhoto.alt,
      description: heroPhoto.alt,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress,
      addressLocality: site.addressLocality,
      addressRegion: site.addressRegion,
      postalCode: site.postalCode,
      addressCountry: "US",
    },
    areaServed: ["Lititz, PA", "Lancaster County, PA", "Central Pennsylvania"],
    sameAs: [site.instagram, site.facebook],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
