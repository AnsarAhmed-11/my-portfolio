warning: in the working copy of 'src/app/page.tsx', LF will be replaced by CRLF the next time Git touches it
[1mdiff --git a/src/app/page.tsx b/src/app/page.tsx[m
[1mindex aa6db26..0c88eca 100644[m
[1m--- a/src/app/page.tsx[m
[1m+++ b/src/app/page.tsx[m
[36m@@ -1,403 +1,86 @@[m
[31m-"use client";[m
[31m-[m
[31m-import { useState } from "react";[m
[31m-import { AnimatePresence, motion, useReducedMotion } from "framer-motion";[m
[32m+[m[32mimport { Navbar } from "@/components/layout/navbar";[m
[32m+[m[32mimport { AnnouncementBar } from "@/components/layout/announcement-bar";[m
[32m+[m[32mimport { Footer } from "@/components/layout/footer";[m
[32m+[m[32mimport { WhatsAppButton } from "@/components/layout/whatsapp-button";[m
[32m+[m[32mimport { StructuredData } from "@/components/seo/structured-data";[m
[32m+[m[32mimport { Hero } from "@/components/sections/hero";[m
[32m+[m[32mimport { About } from "@/components/sections/about";[m
[32m+[m[32mimport { Services } from "@/components/sections/services";[m
[32m+[m[32mimport { Skills } from "@/components/sections/skills";[m
[32m+[m[32mimport { Projects } from "@/components/sections/projects";[m
[32m+[m[32mimport { Pricing } from "@/components/sections/pricing";[m
[32m+[m[32mimport { Testimonials } from "@/components/sections/testimonials";[m
[32m+[m[32mimport { Faq } from "@/components/sections/faq";[m
[32m+[m[32mimport { Contact } from "@/components/sections/contact";[m
[32m+[m[32mimport { faqs } from "@/data/portfolio";[m
[32m+[m[32mimport { isOfferActive } from "@/lib/site-config";[m
 import {[m
[31m-  ArrowDownRight,[m
[31m-  ArrowUpRight,[m
[31m-  Check,[m
[31m-  Github,[m
[31m-  Linkedin,[m
[31m-  Mail,[m
[31m-  Menu,[m
[31m-  MoveUpRight,[m
[31m-  Sparkles,[m
[31m-  X,[m
[31m-} from "lucide-react";[m
[31m-import { projects, services, skills } from "@/data/portfolio";[m
[32m+[m[32m  getApprovedTestimonials,[m
[32m+[m[32m  getPublicSiteSettings,[m
[32m+[m[32m  getPublishedProjects,[m
[32m+[m[32m} from "@/lib/public-data";[m
 [m
[31m-function Reveal({[m
[31m-  children,[m
[31m-  delay = 0,[m
[31m-  className = "",[m
[31m-}: {[m
[31m-  children: React.ReactNode;[m
[31m-  delay?: number;[m
[31m-  className?: string;[m
[31m-}) {[m
[31m-  const reduced = useReducedMotion();[m
[31m-  return ([m
[31m-    <motion.div[m
[31m-      className={className}[m
[31m-      initial={reduced ? undefined : { opacity: 0, y: 24 }}[m
[31m-      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}[m
[31m-      viewport={{ once: true, margin: "-80px" }}[m
[31m-      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}[m
[31m-    >[m
[31m-      {children}[m
[31m-    </motion.div>[m
[31m-  );[m
[31m-}[m
[32m+[m[32mexport const revalidate = 60;[m
 [m
[31m-export default function Home() {[m
[31m-  const [menuOpen, setMenuOpen] = useState(false);[m
[31m-  const [sent, setSent] = useState(false);[m
[31m-  const closeMenu = () => setMenuOpen(false);[m
[31m-  return ([m
[31m-    <main>[m
[31m-      <nav className="nav">[m
[31m-        <a className="brand" href="#top" onClick={closeMenu}>[m
[31m-          <span className="brand-mark">A</span>[m
[31m-          <span>[m
[31m-            ANSAR<span className="brand-dot">.</span>[m
[31m-          </span>[m
[31m-        </a>[m
[31m-        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>[m
[31m-          <a href="#about" onClick={closeMenu}>[m
[31m-            About[m
[31m-          </a>[m
[31m-          <a href="#skills" onClick={closeMenu}>[m
[31m-            Skills[m
[31m-          </a>[m
[31m-          <a href="#projects" onClick={closeMenu}>[m
[31m-            Projects[m
[31m-          </a>[m
[31m-          <a href="#services" onClick={closeMenu}>[m
[31m-            Services[m
[31m-          </a>[m
[31m-          <a href="#contact" onClick={closeMenu}>[m
[31m-            Contact[m
[31m-          </a>[m
[31m-        </div>[m
[31m-        <a className="nav-cta" href="#contact">[m
[31m-          Let&apos;s talk <ArrowUpRight size={15} />[m
[31m-        </a>[m
[31m-        <button[m
[31m-          className="menu-button"[m
[31m-          aria-label="Toggle menu"[m
[31m-          onClick={() => setMenuOpen(!menuOpen)}[m
[31m-        >[m
[31m-          {menuOpen ? <X /> : <Menu />}[m
[31m-        </button>[m
[31m-      </nav>[m
[31m-[m
[31m-      <section id="top" className="hero section-shell">[m
[31m-        <div className="hero-grid">[m
[31m-          <div className="hero-copy">[m
[31m-            <Reveal>[m
[31m-              <p className="eyebrow">[m
[31m-                <span className="pulse" /> Available for select projects{" "}[m
[31m-                <span className="eyebrow-line" />[m
[31m-              </p>[m
[31m-            </Reveal>[m
[31m-            <Reveal delay={0.1}>[m
[31m-              <h1>[m
[31m-                Building digital[m
[31m-                <br />[m
[31m-                <em>experiences</em> that[m
[31m-                <br />[m
[31m-                make an impact<span className="period">.</span>[m
[31m-              </h1>[m
[31m-            </Reveal>[m
[31m-            <Reveal delay={0.2}>[m
[31m-              <p className="hero-intro">[m
[31m-                I&apos;m Ansar, a Full Stack Developer specializing in the MERN[m
[31m-                stack and Next.js. I turn complex ideas into fast, thoughtful,[m
[31m-                and memorable products.[m
[31m-              </p>[m
[31m-            </Reveal>[m
[31m-            <Reveal delay={0.3}>[m
[31m-              <div className="hero-actions">[m
[31m-                <a className="button button-primary" href="#projects">[m
[31m-                  View projects <ArrowDownRight size={17} />[m
[31m-                </a>[m
[31m-                <a className="text-link" href="#contact">[m
[31m-                  Let&apos;s talk <ArrowUpRight size={16} />[m
[31m-                </a>[m
[31m-              </div>[m
[31m-            </Reveal>[m
[31m-          </div>[m
[31m-          <Reveal delay={0.25} className="hero-art">[m
[31m-            <div className="orbit orbit-one" />[m
[31m-            <div className="orbit orbit-two" />[m
[31m-            <div className="hero-card">[m
[31m-              <div className="card-top">[m
[31m-                <span>creative developer</span>[m
[31m-                <span>01 / 04</span>[m
[31m-              </div>[m
[31m-              <div className="art-symbol">[m
[31m-                A<span>+</span>[m
[31m-              </div>[m
[31m-              <div className="card-bottom">[m
[31m-                <span>Designing with intent</span>[m
[31m-                <ArrowUpRight size={16} />[m
[31m-              </div>[m
[31m-            </div>[m
[31m-            <div className="floating-note">[m
[31m-              <Sparkles size={15} /> MERN · Next.js[m
[31m-            </div>[m
[31m-          </Reveal>[m
[31m-        </div>[m
[31m-        <div className="scroll-cue">[m
[31m-          <span>Scroll to explore</span>[m
[31m-          <span className="scroll-line" />[m
[31m-        </div>[m
[31m-      </section>[m
[31m-[m
[31m-      <section id="about" className="section-shell about section-pad">[m
[31m-        <div className="section-label">[m
[31m-          01 <span>About me</span>[m
[31m-        </div>[m
[31m-        <div className="about-grid">[m
[31m-          <Reveal>[m
[31m-            <h2>[m
[31m-              Good products live[m
[31m-              <br />[m
[31m-              at the intersection of[m
[31m-              <br />[m
[31m-              <em>logic &amp; feeling.</em>[m
[31m-            </h2>[m
[31m-          </Reveal>[m
[31m-          <Reveal delay={0.12}>[m
[31m-            <div className="about-copy">[m
[31m-              <p className="large-copy">[m
[31m-                I care about the details that make digital products feel simple,[m
[31m-                useful, and alive.[m
[31m-              </p>[m
[31m-              <p>[m
[31m-                From the first wireframe to the last line of code, I bring a[m
[31m-                balance of product thinking and engineering craft. My approach[m
[31m-                is curious, collaborative, and relentlessly focused on creating[m
[31m-                work that holds up in the real world.[m
[31m-              </p>[m
[31m-              <div className="signature">[m
[31m-                A<span>.</span>[m
[31m-              </div>[m
[31m-            </div>[m
[31m-          </Reveal>[m
[31m-        </div>[m
[31m-      </section>[m
[32m+[m[32mconst CAPABILITIES = [[m
[32m+[m[32m  "Portfolio Websites",[m
[32m+[m[32m  "Business Websites",[m
[32m+[m[32m  "E-commerce Storefronts",[m
[32m+[m[32m  "Full Stack Applications",[m
[32m+[m[32m  "Admin Dashboards",[m
[32m+[m[32m  "REST APIs & Integrations",[m
[32m+[m[32m  "Technical SEO Basics",[m
[32m+[m[32m];[m
 [m
[31m-      <section id="skills" className="section-shell section-pad skills-section">[m
[31m-        <div className="section-heading">[m
[31m-          <div className="section-label">[m
[31m-            02 <span>Skills &amp; tools</span>[m
[31m-          </div>[m
[31m-          <p>[m
[31m-            The tools I use to turn ambitious ideas[m
[31m-            <br className="desktop-only" /> into dependable digital experiences.[m
[31m-          </p>[m
[31m-        </div>[m
[31m-        <div className="skills-list">[m
[31m-          {skills.map(([category, list], i) => ([m
[31m-            <Reveal key={category} delay={i * 0.06}>[m
[31m-              <div className="skill-row">[m
[31m-                <span className="skill-index">0{i + 1}</span>[m
[31m-                <h3>{category}</h3>[m
[31m-                <p>{list}</p>[m
[31m-                <ArrowUpRight size={18} className="skill-arrow" />[m
[31m-              </div>[m
[31m-            </Reveal>[m
[31m-          ))}[m
[31m-        </div>[m
[31m-      </section>[m
[32m+[m[32mexport default async function HomePage() {[m
[32m+[m[32m  const [settings, projectList, testimonialList] = await Promise.all([[m
[32m+[m[32m    getPublicSiteSettings(),[m
[32m+[m[32m    getPublishedProjects({ featuredOnly: true }),[m
[32m+[m[32m    getApprovedTestimonials(),[m
[32m+[m[32m  ]);[m
[32m+[m[32m  const offerActive = isOfferActive(settings);[m
 [m
[31m-      <section[m
[31m-        id="projects"[m
[31m-        className="section-shell section-pad projects-section"[m
[31m-      >[m
[31m-        <div className="section-heading">[m
[31m-          <div className="section-label">[m
[31m-            03 <span>Selected work</span>[m
[31m-          </div>[m
[31m-          <p>[m
[31m-            Real projects, considered solutions,[m
[31m-            <br className="desktop-only" /> and a lot of care in the details.[m
[31m-          </p>[m
[31m-        </div>[m
[31m-        <div className="project-list">[m
[31m-          {projects.map((project, i) => ([m
[31m-            <Reveal key={project.title} delay={i * 0.1}>[m
[31m-              <article className={`project-card ${project.tone}`}>[m
[31m-                <div className="project-preview">[m
[31m-                  <div className="preview-window">[m
[31m-                    <div className="window-bar">[m
[31m-                      <i />[m
[31m-                      <i />[m
[31m-                      <i />[m
[31m-                      <span>[m
[31m-                        {project.title.toLowerCase().replaceAll(" ", "-")}.com[m
[31m-                      </span>[m
[31m-                    </div>[m
[31m-                    <div className="preview-content">[m
[31m-                      <div className="preview-kicker">{project.accent}</div>[m
[31m-                      <div className="preview-title">{project.title}</div>[m
[31m-                      <div className="preview-line" />[m
[31m-                      <div className="preview-line short" />[m
[31m-                    </div>[m
[31m-                  </div>[m
[31m-                  <span className="project-number">{project.number}</span>[m
[31m-                </div>[m
[31m-                <div className="project-info">[m
[31m-                  <div>[m
[31m-                    <p className="project-type">{project.type}</p>[m
[31m-                    <h3>{project.title}</h3>[m
[31m-                    <p>{project.description}</p>[m
[31m-                    <div className="tag-list">[m
[31m-                      {project.tags.map((tag) => ([m
[31m-                        <span key={tag}>{tag}</span>[m
[31m-                      ))}[m
[31m-                    </div>[m
[31m-                  </div>[m
[31m-                  <a[m
[31m-                    className="round-arrow"[m
[31m-                    href="#contact"[m
[31m-                    aria-label={`Discuss ${project.title}`}[m
[31m-                  >[m
[31m-                    <MoveUpRight size={19} />[m
[31m-                  </a>[m
[31m-                </div>[m
[31m-              </article>[m
[31m-            </Reveal>[m
[31m-          ))}[m
[31m-        </div>[m
[31m-      </section>[m
[32m+[m[32m  return ([m
[32m+[m[32m    <div className="flex min-h-screen flex-col bg-background text-foreground">[m
[32m+[m[32m      <StructuredData settings={settings} />[m
[32m+[m[32m      <AnnouncementBar[m
[32m+[m[32m        active={offerActive}[m
[32m+[m[32m        offerPrice={settings.offerPrice}[m
[32m+[m[32m        offerKey={settings.offerEndDate}[m
[32m+[m[32m      />[m
[32m+[m[32m      <Navbar />[m
 [m
[31m-      <section className="marquee" aria-label="Capabilities">[m
[31m-        <div>[m
[31m-          CREATE <span>✦</span> BUILD <span>✦</span> ITERATE <span>✦</span>{" "}[m
[31m-          CREATE <span>✦</span> BUILD <span>✦</span> ITERATE <span>✦</span>[m
[31m-        </div>[m
[31m-      </section>[m
[32m+[m[32m      <main id="main-content" className="flex-1">[m
[32m+[m[32m        <Hero />[m
 [m
[31m-      <section[m
[31m-        id="services"[m
[31m-        className="section-shell section-pad services-section"[m
[31m-      >[m
[31m-        <div className="services-grid">[m
[31m-          <div>[m
[31m-            <div className="section-label">[m
[31m-              04 <span>What I do</span>[m
[31m-            </div>[m
[31m-            <h2>[m
[31m-              Let&apos;s make[m
[31m-              <br />[m
[31m-              <em>something useful.</em>[m
[31m-            </h2>[m
[31m-            <p className="services-intro">[m
[31m-              Whether you&apos;re validating an idea or scaling what&apos;s[m
[31m-              already working, I can help you move with clarity.[m
[31m-            </p>[m
[31m-          </div>[m
[31m-          <div className="service-list">[m
[31m-            {services.map((service, i) => ([m
[31m-              <Reveal key={service} delay={i * 0.04}>[m
[31m-                <div className="service-row">[m
[31m-                  <span>0{i + 1}</span>[m
[31m-                  <h3>{service}</h3>[m
[31m-                  <ArrowUpRight size={17} />[m
[31m-                </div>[m
[31m-              </Reveal>[m
[32m+[m[32m        <div[m
[32m+[m[32m          aria-label="Core capabilities"[m
[32m+[m[32m          className="overflow-hidden border-b border-line bg-elevated/60 py-4"[m
[32m+[m[32m        >[m
[32m+[m[32m          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">[m
[32m+[m[32m            {[...CAPABILITIES, ...CAPABILITIES].map((label, idx) => ([m
[32m+[m[32m              <span key={`${label}-${idx}`} className="inline-flex items-center gap-10">[m
[32m+[m[32m                <span>{label}</span>[m
[32m+[m[32m                <span className="text-gold" aria-hidden="true">[m
[32m+[m[32m                  ✦[m
[32m+[m[32m                </span>[m
[32m+[m[32m              </span>[m
             ))}[m
           </div>[m
         </div>[m
[31m-      </section>[m
 [m
[31m-      <section id="contact" className="contact section-shell section-pad">[m
[31m-        <div className="contact-grid">[m
[31m-          <div>[m
[31m-            <div className="section-label">[m
[31m-              05 <span>Start a conversation</span>[m
[31m-            </div>[m
[31m-            <h2>[m
[31m-              Have an idea?[m
[31m-              <br />[m
[31m-              <em>Let&apos;s talk.</em>[m
[31m-            </h2>[m
[31m-            <p className="contact-intro">[m
[31m-              Tell me a little about what you&apos;re building. I&apos;ll get[m
[31m-              back to you as soon as I can.[m
[31m-            </p>[m
[31m-            <div className="contact-links">[m
[31m-              <a href="mailto:ahmeddevelopers01@gmail.com">[m
[31m-                <Mail size={17} /> ahmeddevelopers01@gmail.com[m
[31m-              </a>[m
[31m-              <a href="https://github.com" target="_blank" rel="noreferrer">[m
[31m-                <Github size={17} /> GitHub <ArrowUpRight size={14} />[m
[31m-              </a>[m
[31m-              <a href="https://linkedin.com" target="_blank" rel="noreferrer">[m
[31m-                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />[m
[31m-              </a>[m
[31m-            </div>[m
[31m-          </div>[m
[31m-          <form[m
[31m-            className="contact-form"[m
[31m-            onSubmit={(e) => {[m
[31m-              e.preventDefault();[m
[31m-              setSent(true);[m
[31m-            }}[m
[31m-          >[m
[31m-            <label>[m
[31m-              Name[m
[31m-              <input required name="name" placeholder="Your name" />[m
[31m-            </label>[m
[31m-            <label>[m
[31m-              Email[m
[31m-              <input[m
[31m-                required[m
[31m-                type="email"[m
[31m-                name="email"[m
[31m-                placeholder="you@company.com"[m
[31m-              />[m
[31m-            </label>[m
[31m-            <label>[m
[31m-              Subject[m
[31m-              <input[m
[31m-                required[m
[31m-                name="subject"[m
[31m-                placeholder="What can I help with?"[m
[31m-              />[m
[31m-            </label>[m
[31m-            <label>[m
[31m-              Message[m
[31m-              <textarea[m
[31m-                required[m
[31m-                name="message"[m
[31m-                rows={4}[m
[31m-                placeholder="Tell me about your project..."[m
[31m-              />[m
[31m-            </label>[m
[31m-            <button className="button button-primary form-button" type="submit">[m
[31m-              {sent ? ([m
[31m-                <>[m
[31m-                  Message ready <Check size={17} />[m
[31m-                </>[m
[31m-              ) : ([m
[31m-                <>[m
[31m-                  Send message <ArrowUpRight size={17} />[m
[31m-                </>[m
[31m-              )}[m
[31m-            </button>[m
[31m-            {sent && ([m
[31m-              <p className="form-note">[m
[31m-                Thanks — your message is prepared. Connect the form to Resend to[m
[31m-                deliver it.[m
[31m-              </p>[m
[31m-            )}[m
[31m-          </form>[m
[31m-        </div>[m
[31m-      </section>[m
[32m+[m[32m        <About />[m
[32m+[m[32m        <Services />[m
[32m+[m[32m        <Skills />[m
[32m+[m[32m        <Projects items={projectList} />[m
[32m+[m[32m        <Pricing offerActive={offerActive} />[m
[32m+[m[32m        <Testimonials items={testimonialList} />[m
[32m+[m[32m        <Faq items={faqs} />[m
[32m+[m[32m        <Contact settings={settings} />[m
[32m+[m[32m      </main>[m
 [m
[31m-      <footer className="footer section-shell">[m
[31m-        <a className="brand" href="#top">[m
[31m-          <span className="brand-mark">A</span>[m
[31m-          <span>[m
[31m-            ANSAR<span className="brand-dot">.</span>[m
[31m-          </span>[m
[31m-        </a>[m
[31m-        <p>Designed &amp; built with intention.</p>[m
[31m-        <span>© {new Date().getFullYear()} Ansar</span>[m
[31m-      </footer>[m
[31m-    </main>[m
[32m+[m[32m      <Footer settings={settings} />[m
[32m+[m[32m      <WhatsAppButton phoneNumber={settings.whatsappNumber} />[m
[32m+[m[32m    </div>[m
   );[m
 }[m
