import { site } from "@/lib/site";

/**
 * schema.org Person for search engines: who this site is about, the job title and the
 * profile links. Facts only from the CV. Rendered on the home page.
 * Check it with https://validator.schema.org/ or Google's Rich Results Test.
 */
export default function PersonJsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    // The name in this site's address and in the GitHub / LinkedIn handles.
    alternateName: "Irfan Abbasi",
    jobTitle: site.title,
    description: site.summary,
    url: site.url,
    image: `${site.url}/images/hero/portrait.jpg`,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
    sameAs: [site.linkedin, site.github],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "REST APIs",
      "GraphQL",
      "Frontend architecture",
      "Web performance",
      "AI integrations",
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Manipal University Jaipur" },
      { "@type": "CollegeOrUniversity", name: "Delhi University" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escaped "<" keeps the JSON from ever closing the script tag early (per the Next.js
      // JSON-LD guide).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
