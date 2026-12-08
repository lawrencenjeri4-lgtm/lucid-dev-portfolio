import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact", description: "Contact Lawrence Njeri about opportunities, projects and collaborations." };

export default function Contact() {
  return (
    <main className="page-shell">
      <section className="page-hero contact-page-hero"><p className="eyebrow">LET'S START A CONVERSATION</p><h1>Have a challenge?<br /><span>Let's build a solution.</span></h1><p>I'm open to internships, junior developer opportunities, freelance work and collaborations. If you think I could contribute to what you're building, I'd love to hear from you.</p></section>
      <section className="contact-methods">
        <a href="mailto:lawrencenjeri4@gmail.com" className="contact-method"><span className="method-icon">@</span><div><small>EMAIL ME</small><h2>lawrencenjeri4@gmail.com</h2><p>Best for opportunities and project enquiries.</p></div><b>↗</b></a>
        <a href="https://www.linkedin.com/in/lawrence-njeri-8b9b6540b/" target="_blank" rel="noreferrer" className="contact-method"><span className="method-icon">in</span><div><small>CONNECT ON LINKEDIN</small><h2>Lawrence Njeri</h2><p>Let's connect professionally.</p></div><b>↗</b></a>
        <a href="https://github.com/lawrencenjeri4-lgtm" target="_blank" rel="noreferrer" className="contact-method"><span className="method-icon">⌘</span><div><small>EXPLORE MY CODE</small><h2>GitHub profile</h2><p>Browse my projects and experiments.</p></div><b>↗</b></a>
      </section>
    </main>
  );
}
