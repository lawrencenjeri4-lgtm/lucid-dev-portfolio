import type { Metadata } from "next";

export const metadata: Metadata = { title: "Kenya Ultra", description: "A WhatsApp automation project by Lawrence Njeri." };

export default function KenyaUltra() {
  return (
    <main className="page-shell">
      <section className="page-hero"><p className="eyebrow">FEATURED PROJECT / 01</p><h1>Kenya <span>Ultra.</span></h1><p>A WhatsApp automation project exploring interactive commands, group tools, automation and a connected web experience.</p><div className="hero-actions"><a className="button button-primary" href="https://github.com/lawrencenjeri4-lgtm/Kenya-ultra" target="_blank" rel="noreferrer">View repository ↗</a><a className="button button-ghost" href="https://kenya-ultra-web.vercel.app" target="_blank" rel="noreferrer">Project website ↗</a></div></section>
      <section className="detail-panel"><div><p className="eyebrow">OVERVIEW</p><h2>Making messaging <span>more useful.</span></h2><p>Kenya Ultra is one of my ongoing explorations into messaging automation. The project has involved bot commands, deployment, connection management and a companion web experience.</p></div><div className="detail-facts"><span><small>AREA</small>Messaging automation</span><span><small>LANGUAGE</small>JavaScript</span><span><small>FOCUS</small>Bot features & deployment</span></div></section>
    </main>
  );
}
