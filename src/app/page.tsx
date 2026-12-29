"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Github,
  Linkedin,
  Mail,
  Menu,
  MoveUpRight,
  Sparkles,
  X,
} from "lucide-react";
import { projects, services, skills } from "@/data/portfolio";

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? undefined : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark">A</span>
          <span>
            ANSAR<span className="brand-dot">.</span>
          </span>
        </a>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>
        <a className="nav-cta" href="#contact">
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section id="top" className="hero section-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <Reveal>
              <p className="eyebrow">
                <span className="pulse" /> Available for select projects{" "}
                <span className="eyebrow-line" />
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1>
                Building digital
                <br />
                <em>experiences</em> that
                <br />
                make an impact<span className="period">.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="hero-intro">
                I&apos;m Ansar, a Full Stack Developer specializing in the MERN
                stack and Next.js. I turn complex ideas into fast, thoughtful,
                and memorable products.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  View projects <ArrowDownRight size={17} />
                </a>
                <a className="text-link" href="#contact">
                  Let&apos;s talk <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.25} className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-card">
              <div className="card-top">
                <span>creative developer</span>
                <span>01 / 04</span>
              </div>
              <div className="art-symbol">
                A<span>+</span>
              </div>
              <div className="card-bottom">
                <span>Designing with intent</span>
                <ArrowUpRight size={16} />
              </div>
            </div>
            <div className="floating-note">
              <Sparkles size={15} /> MERN · Next.js
            </div>
          </Reveal>
        </div>
        <div className="scroll-cue">
          <span>Scroll to explore</span>
          <span className="scroll-line" />
        </div>
      </section>

      <section id="about" className="section-shell about section-pad">
        <div className="section-label">
          01 <span>About me</span>
        </div>
        <div className="about-grid">
          <Reveal>
            <h2>
              Good products live
              <br />
              at the intersection of
              <br />
              <em>logic &amp; feeling.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="about-copy">
              <p className="large-copy">
                I care about the details that make digital products feel simple,
                useful, and alive.
              </p>
              <p>
                From the first wireframe to the last line of code, I bring a
                balance of product thinking and engineering craft. My approach
                is curious, collaborative, and relentlessly focused on creating
                work that holds up in the real world.
              </p>
              <div className="signature">
                A<span>.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="section-shell section-pad skills-section">
        <div className="section-heading">
          <div className="section-label">
            02 <span>Skills &amp; tools</span>
          </div>
          <p>
            The tools I use to turn ambitious ideas
            <br className="desktop-only" /> into dependable digital experiences.
          </p>
        </div>
        <div className="skills-list">
          {skills.map(([category, list], i) => (
            <Reveal key={category} delay={i * 0.06}>
              <div className="skill-row">
                <span className="skill-index">0{i + 1}</span>
                <h3>{category}</h3>
                <p>{list}</p>
                <ArrowUpRight size={18} className="skill-arrow" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="section-shell section-pad projects-section"
      >
        <div className="section-heading">
          <div className="section-label">
            03 <span>Selected work</span>
          </div>
          <p>
            Real projects, considered solutions,
            <br className="desktop-only" /> and a lot of care in the details.
          </p>
        </div>
        <div className="project-list">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.1}>
              <article className={`project-card ${project.tone}`}>
                <div className="project-preview">
                  <div className="preview-window">
                    <div className="window-bar">
                      <i />
                      <i />
                      <i />
                      <span>
                        {project.title.toLowerCase().replaceAll(" ", "-")}.com
                      </span>
                    </div>
                    <div className="preview-content">
                      <div className="preview-kicker">{project.accent}</div>
                      <div className="preview-title">{project.title}</div>
                      <div className="preview-line" />
                      <div className="preview-line short" />
                    </div>
                  </div>
                  <span className="project-number">{project.number}</span>
                </div>
                <div className="project-info">
                  <div>
                    <p className="project-type">{project.type}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  <a
                    className="round-arrow"
                    href="#contact"
                    aria-label={`Discuss ${project.title}`}
                  >
                    <MoveUpRight size={19} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="marquee" aria-label="Capabilities">
        <div>
          CREATE <span>✦</span> BUILD <span>✦</span> ITERATE <span>✦</span>{" "}
          CREATE <span>✦</span> BUILD <span>✦</span> ITERATE <span>✦</span>
        </div>
      </section>

      <section
        id="services"
        className="section-shell section-pad services-section"
      >
        <div className="services-grid">
          <div>
            <div className="section-label">
              04 <span>What I do</span>
            </div>
            <h2>
              Let&apos;s make
              <br />
              <em>something useful.</em>
            </h2>
            <p className="services-intro">
              Whether you&apos;re validating an idea or scaling what&apos;s
              already working, I can help you move with clarity.
            </p>
          </div>
          <div className="service-list">
            {services.map((service, i) => (
              <Reveal key={service} delay={i * 0.04}>
                <div className="service-row">
                  <span>0{i + 1}</span>
                  <h3>{service}</h3>
                  <ArrowUpRight size={17} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact section-shell section-pad">
        <div className="contact-grid">
          <div>
            <div className="section-label">
              05 <span>Start a conversation</span>
            </div>
            <h2>
              Have an idea?
              <br />
              <em>Let&apos;s talk.</em>
            </h2>
            <p className="contact-intro">
              Tell me a little about what you&apos;re building. I&apos;ll get
              back to you as soon as I can.
            </p>
            <div className="contact-links">
              <a href="mailto:ahmeddevelopers01@gmail.com">
                <Mail size={17} /> ahmeddevelopers01@gmail.com
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label>
              Name
              <input required name="name" placeholder="Your name" />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                name="email"
                placeholder="you@company.com"
              />
            </label>
            <label>
              Subject
              <input
                required
                name="subject"
                placeholder="What can I help with?"
              />
            </label>
            <label>
              Message
              <textarea
                required
                name="message"
                rows={4}
                placeholder="Tell me about your project..."
              />
            </label>
            <button className="button button-primary form-button" type="submit">
              {sent ? (
                <>
                  Message ready <Check size={17} />
                </>
              ) : (
                <>
                  Send message <ArrowUpRight size={17} />
                </>
              )}
            </button>
            {sent && (
              <p className="form-note">
                Thanks — your message is prepared. Connect the form to Resend to
                deliver it.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="footer section-shell">
        <a className="brand" href="#top">
          <span className="brand-mark">A</span>
          <span>
            ANSAR<span className="brand-dot">.</span>
          </span>
        </a>
        <p>Designed &amp; built with intention.</p>
        <span>© {new Date().getFullYear()} Ansar</span>
      </footer>
    </main>
  );
}
