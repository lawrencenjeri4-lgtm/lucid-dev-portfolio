
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://lucid.is-a.dev/#person",
      name: "Lawrence Njeri",
      url: "https://lucid.is-a.dev",
      jobTitle: "Developer",
      description:
        "Developer from Kenya exploring software engineering, automation, AI and web development.",
      sameAs: [
        "https://github.com/lawrencenjeri4-lgtm",
        "https://www.linkedin.com/in/lawrence-njeri-8b9b6540b/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://lucid.is-a.dev/#website",
      name: "Lucid Dev",
      url: "https://lucid.is-a.dev",
      author: {
        "@id": "https://lucid.is-a.dev/#person"
      }
    }
  ]
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c")
      }}
    />
  );
}
