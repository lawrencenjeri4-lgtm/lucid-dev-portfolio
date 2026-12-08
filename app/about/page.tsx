import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About", description: "Learn about Lawrence Njeri, the developer behind Lucid Dev." };

export default function About() {
  return (
    <main className="page-shell">
      <section className="page-hero about-hero">
        <p className="eyebrow">BEHIND THE CODE</p>
        <h1>Hey, I'm Lawrence.<br /><span>Curious by nature. Builder by choice.</span></h1>
        <p>I'm a developer from Kenya who enjoys exploring how technology works and using that knowledge to create useful digital experiences.</p>
      </section>
      <section className="about-layout">
        <div className="about-photo-placeholder"><div className="photo-monogram">LN<span>.</span></div><p>YOUR PHOTO GOES HERE</p><small>A professional portrait will make this section more personal.</small></div>
        <div className="about-story">
          <p className="eyebrow">MY STORY</p>
          <h2>I learn best by <span>building.</span></h2>
          <p>My journey is driven by curiosity. I enjoy taking things apart, understanding how they work and then creating my own versions. That curiosity has led me into web development, JavaScript, Python, messaging bots, automation and AI experiments.</p>
          <p>I don't see learning as something separate from building. Each project gives me a reason to research, solve problems, improve my skills and understand the needs of the people who might use what I create.</p>
          <p>I'm looking for opportunities to grow with a team, contribute to real projects and become a stronger software developer through practical experience.</p>
          <Link href="/contact" className="button button-primary">Let's connect ↗</Link>
        </div>
      </section>
      <section className="section-block skills-section">
        <p className="eyebrow">MY TOOLKIT</p><h2>Tools I work and learn <span>with.</span></h2>
        <div className="skills-grid">
          {["JavaScript", "TypeScript", "Python", "HTML & CSS", "React / Next.js", "Node.js", "Git & GitHub", "APIs & integrations", "Automation", "Machine learning fundamentals"].map((skill) => <span key={skill}>{skill}<i>✳</i></span>)}
        </div>
        <p className="skills-note">This is a working toolkit, not a claim of mastery. I'm continuously improving through projects and practice.</p>
      </section>
    </main>
  );
}
