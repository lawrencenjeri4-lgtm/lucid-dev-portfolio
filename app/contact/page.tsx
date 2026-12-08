
"use client";

import { useState, type FormEvent } from "react";
import type { Metadata } from "next";

// Contact page
export default function Contact() {
  const [sending, setSending] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const subject = String(form.get("subject") || "");
    const message = String(form.get("message") || "");

    const body = `Hello Lawrence,

${message}

From: ${name}
Email: ${email}`;

    const mailto = `mailto:lawrencenjeri4@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    setSending(false);
  }

  return (
    <main className="page-shell">
      <section className="page-hero contact-page-hero">
        <p className="eyebrow">LET'S START A CONVERSATION</p>

        <h1>
          Have a challenge?
          <br />
          <span>Let's build a solution.</span>
        </h1>

        <p>
          I'm open to internships, junior developer opportunities,
          freelance work and collaborations. If you think I could
          contribute to what you're building, I'd love to hear from you.
        </p>
      </section>

      <section className="contact-methods">
        <a href="mailto:lawrencenjeri4@gmail.com" className="contact-method">
          <span className="method-icon">@</span>
          <div>
            <small>EMAIL ME</small>
            <h2>lawrencenjeri4@gmail.com</h2>
            <p>Best for opportunities and project enquiries.</p>
          </div>
          <b>↗</b>
        </a>

        <a
          href="https://www.linkedin.com/in/lawrence-njeri-8b9b6540b/"
          target="_blank"
          rel="noreferrer"
          className="contact-method"
        >
          <span className="method-icon">in</span>
          <div>
            <small>CONNECT ON LINKEDIN</small>
            <h2>Lawrence Njeri</h2>
            <p>Let's connect professionally.</p>
          </div>
          <b>↗</b>
        </a>

        <a
          href="https://github.com/lawrencenjeri4-lgtm"
          target="_blank"
          rel="noreferrer"
          className="contact-method"
        >
          <span className="method-icon">⌘</span>
          <div>
            <small>EXPLORE MY CODE</small>
            <h2>GitHub profile</h2>
            <p>Browse my projects and experiments.</p>
          </div>
          <b>↗</b>
        </a>
      </section>

      <section className="contact-form-section">
        <div className="contact-form-intro">
          <p className="eyebrow">SEND A MESSAGE</p>
          <h2>Have something in mind?</h2>
          <p>
            Tell me a little about your idea, opportunity or project.
            I'll be happy to hear from you.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="form-field">
              Your name
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />
            </label>

            <label className="form-field">
              Your email
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </label>
          </div>

          <label className="form-field">
            Subject
            <input
              type="text"
              name="subject"
              placeholder="What would you like to discuss?"
              required
            />
          </label>

          <label className="form-field">
            Your message
            <textarea
              name="message"
              rows={6}
              placeholder="Write your message here..."
              required
            />
          </label>

          <button
            type="submit"
            className="contact-submit"
            disabled={sending}
          >
            {sending ? "Preparing message..." : "Prepare message ↗"}
          </button>

          <p className="form-note">
            Your email application will open with your message ready to send.
          </p>
        </form>
      </section>
    </main>
  );
}
