import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = { title: "Projects", description: "Selected software, bot, automation, web and machine-learning projects by Lawrence Njeri." };

const projects = [
  { number: "01", name: "Kenya Ultra", type: "WhatsApp automation", description: "A WhatsApp bot project exploring interactive commands, group management, automation and a connected web experience.", tags: ["JavaScript", "Node.js", "Baileys"], href: "https://github.com/lawrencenjeri4-lgtm/Kenya-ultra", accent: "art-violet", symbol: "K", featured: true },
  { number: "02", name: "DuoTask Pro", type: "Productivity platform", description: "A gamified productivity platform concept with tasks, daily streaks, XP, achievements and collaborative workspaces.", tags: ["JavaScript", "Productivity", "Web"], href: "https://github.com/lawrencenjeri4-lgtm/duotask-pro", accent: "art-blue", symbol: "D" },
  { number: "03", name: "NodeHost Platform", type: "Hosting platform", description: "A project focused on bot hosting workflows and platform-style management for deployed services.", tags: ["JavaScript", "Hosting", "Platform"], href: "https://github.com/lawrencenjeri4-lgtm/nodehost-platform", accent: "art-green", symbol: "N" },
  { number: "04", name: "Lucid XMD Bot", type: "Telegram bot", description: "A Telegram bot project combining AI chat experiments, media downloads, admin tools and utility commands.", tags: ["JavaScript", "Telegram", "AI"], href: "https://github.com/lawrencenjeri4-lgtm/lucid-xmd-bot", accent: "art-orange", symbol: "X" },
  { number: "05", name: "Vortex XMD", type: "Multi-device bot", description: "A multi-device WhatsApp bot project exploring AI chat, pairing-code authentication, media tools, moderation and automation.", tags: ["TypeScript", "WhatsApp", "Automation"], href: "https://github.com/lawrencenjeri4-lgtm/vortex-xmd", accent: "art-pink", symbol: "V" },
  { number: "06", name: "Machine Learning Experiments", type: "Data & machine learning", description: "Python regression projects exploring maize-yield estimation and Nairobi housing-price data.", tags: ["Python", "Regression", "Data"], href: "https://github.com/lawrencenjeri4-lgtm/maize-yield-regression", accent: "art-cyan", symbol: "ML" },
  { number: "07", name: "Data Shield Academy", type: "Cybersecurity education", description: "A web project focused on introducing cybersecurity concepts and awareness through an educational experience.", tags: ["HTML", "Cybersecurity", "Education"], href: "https://github.com/lawrencenjeri4-lgtm/data-shield-academy", accent: "art-red", symbol: "S" },
  { number: "08", name: "NovaX Bot", type: "WhatsApp bot", description: "An additional bot project in my messaging automation experiments and development journey.", tags: ["JavaScript", "Bots", "Automation"], href: "https://github.com/lawrencenjeri4-lgtm/novaX-bot", accent: "art-indigo", symbol: "N" },
];

export default function Projects() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <p className="eyebrow">THE WORKBENCH</p>
        <h1>Projects, experiments<br /><span>and things in progress.</span></h1>
        <p>Every project is a chance to learn something new, solve a problem and make an idea more real. Here's a selection of work from my GitHub.</p>
        <div className="page-meta"><span>08 SELECTED PROJECTS</span><span>CODE · EXPERIMENT · ITERATE</span></div>
      </section>
      <section className="project-grid all-projects">
        {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
      </section>
      <div className="github-callout"><div><p className="eyebrow">MORE EXPERIMENTS</p><h2>There's more on GitHub.</h2><p>Browse repositories, prototypes and ongoing experiments.</p></div><a className="button button-primary" href="https://github.com/lawrencenjeri4-lgtm" target="_blank" rel="noreferrer">Explore GitHub ↗</a></div>
    </main>
  );
}
