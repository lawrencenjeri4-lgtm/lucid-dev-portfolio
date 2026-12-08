export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Lawrence Njeri",
    alternateName: "Lucid Dev",
    url: "https://lucid.is-a.dev",
    jobTitle: "Software Developer",
    description:
      "Developer building automation tools, bots, AI experiments and web applications.",
    email: "mailto:lawrencenjeri4@gmail.com",
    sameAs: [
      "https://github.com/lawrencenjeri4-lgtm",
      "https://www.linkedin.com/in/lawrence-njeri-8b9b6540b/",
      "https://www.instagram.com/callme.grimvibe/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
