import type { Metadata } from "next";

export const metadata: Metadata = { title: "Connect", description: "Find Lawrence Njeri and Lucid Dev online." };

const socials = [
  { name: "GitHub", handle: "@lawrencenjeri4-lgtm", description: "Code, repositories and experiments.", href: "https://github.com/lawrencenjeri4-lgtm", mark: "GH" },
  { name: "LinkedIn", handle: "Lawrence Njeri", description: "Professional profile and career updates.", href: "https://www.linkedin.com/in/lawrence-njeri-8b9b6540b/", mark: "in" },
  { name: "Instagram", handle: "@callme.grimvibe", description: "A little more beyond the code.", href: "https://www.instagram.com/callme.grimvibe/", mark: "IG" },
];

export default function Channels() {
  return (
    <main className="page-shell">
      <section className="page-hero"><p className="eyebrow">AROUND THE WEB</p><h1>Find me <span>online.</span></h1><p>Follow the work, explore the code or reach out. I'm always happy to connect with people building interesting things.</p></section>
      <section className="social-grid">
        {socials.map((item) => <a className="social-card" href={item.href} target="_blank" rel="noreferrer" key={item.name}><span className="social-mark">{item.mark}</span><div><h2>{item.name}</h2><strong>{item.handle}</strong><p>{item.description}</p></div><span className="social-arrow">↗</span></a>)}
      </section>
    </main>
  );
}
