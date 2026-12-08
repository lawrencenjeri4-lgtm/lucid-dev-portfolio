
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <main>
      <section className="hero section-wrap">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="availability">
              <span className="pulse-dot" />
              OPEN TO OPPORTUNITIES & COLLABORATION
            </div>

            <p className="eyebrow">HELLO, I'M LAWRENCE NJERI</p>

            <h1>
              I turn curious ideas into{" "}
              <span>useful digital things.</span>
            </h1>

            <p className="hero-description">
              I'm a developer from Kenya exploring software engineering,
              automation, AI and the web. I enjoy taking an idea from a
              rough sketch to something people can actually use.
            </p>

            <div className="hero-actions">
              <Link href="/projects" className="button button-primary">
                Explore my work <span>↗</span>
              </Link>
              <Link href="/contact" className="button button-ghost">
                Let's connect
              </Link>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/lawrencenjeri4-lgtm" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/lawrence-njeri-8b9b6540b/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="mailto:lawrencenjeri4@gmail.com">Email ↗</a>
            </div>

            <div className="hero-stats">
              <div><strong>08</strong><span>FEATURED PROJECTS</span></div>
              <div><strong>03</strong><span>CORE EXPLORATION AREAS</span></div>
              <div><strong>KE</strong><span>BUILDING FROM KENYA</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Lucid Dev digital identity">
            <div className="visual-grid" />
            <div className="visual-ring ring-a" />
            <div className="visual-ring ring-b" />
            <div className="visual-core"><span>L</span><i>✳</i></div>
            <div className="floating-chip chip-top"><b>01</b><span>BUILD</span></div>
            <div className="floating-chip chip-bottom"><b>∞</b><span>KEEP LEARNING</span></div>
            <div className="visual-caption">IDEAS → CODE → IMPACT</div>
          </div>
        </div>
        <div className="hero-footnote">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </div>
      </section>

      <section className="intro-strip">
        <div className="section-wrap intro-inner">
          <span className="mini-label">MY APPROACH</span>
          <p>
            Curiosity first. <b>Build with purpose.</b> Improve every iteration.
            <span className="approach-tail"> — from bots and web apps to data experiments.</span>
          </p>
        </div>
      </section>

      <section className="tech-ticker" aria-label="Technologies and interests">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <span key={index}>
              JAVASCRIPT ✳ NODE.JS ✳ PYTHON ✳ WEB DEVELOPMENT ✳
              AI EXPERIMENTS ✳ AUTOMATION ✳
            </span>
          ))}
        </div>
      </section>

      <section className="section-wrap section-block" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2>A selection of things I've been <span>building.</span></h2>
          </div>
          <Link href="/projects" className="text-link">
            View all projects <span>↗</span>
          </Link>
        </div>

        <div className="project-grid home-project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </section>

      <section className="section-wrap section-block capabilities">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHAT I ENJOY</p>
            <h2>Where ideas meet <span>execution.</span></h2>
          </div>
        </div>

        <div className="capability-grid">
          <article>
            <span className="cap-number">01 / BUILD</span>
            <div className="cap-icon">⌘</div>
            <h3>Web & software</h3>
            <p>Creating responsive websites, practical tools and digital products.</p>
          </article>
          <article>
            <span className="cap-number">02 / AUTOMATE</span>
            <div className="cap-icon">⌁</div>
            <h3>Bots & automation</h3>
            <p>Exploring messaging bots, integrations and useful automated workflows.</p>
          </article>
          <article>
            <span className="cap-number">03 / EXPLORE</span>
            <div className="cap-icon">✳</div>
            <h3>AI & data</h3>
            <p>Learning through AI experiments, Python projects and data-driven ideas.</p>
          </article>
        </div>
      </section>

      <section className="section-wrap about-band">
        <div className="about-mark">LN<span>.</span></div>
        <div>
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Not just writing code.<br /><span>Solving problems.</span></h2>
          <p className="about-band-copy">
            I’m a self-driven developer who learns by building. I value
            curiosity, consistency, clear communication and making technology useful.
          </p>
          <Link href="/about" className="text-link">More about me ↗</Link>
        </div>
      </section>

      <section className="section-wrap contact-banner">
        <p className="eyebrow">HAVE AN IDEA OR AN OPPORTUNITY?</p>
        <h2>Let's make something <span>meaningful.</span></h2>
        <p>
          I'm open to entry-level opportunities, freelance projects,
          internships and collaborations.
        </p>
        <Link href="/contact" className="button button-primary">
          Get in touch <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
