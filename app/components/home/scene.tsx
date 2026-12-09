"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lab, projects, techLabels } from "../../data/projects";
import { SiteFooter } from "../site-footer";
import { SiteNav } from "../site-nav";
import { Arrow, ArrowUp, Discord, GitHub, LinkedIn } from "../icons";
import { EMAIL, LINKS } from "../../data/site";
import { startScene } from "./engine";


const Chips = ({ tech }: { tech: string[] }) => (
  <ul className="chips" aria-label="Tech stack">
    {tech.map((t) => (
      <li key={t}>{techLabels[t] ?? t}</li>
    ))}
  </ul>
);

export function Scene() {
  const root = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    if (!root.current) return;
    return startScene(root.current);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(""), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied("Copied");
    } catch {
      setCopied("Select it to copy");
    }
  };

  return (
    <div ref={root} className="scene">
      <canvas id="field" className="dust" aria-hidden="true" />
      <div className="scan" aria-hidden="true" />
      <div className="term" id="term" aria-hidden="true">
        <p />
        <p />
        <p />
        <p />
      </div>
      <SiteNav home />

      <main>
        <section className="hero" id="home" aria-labelledby="h1">
          <div className="glow l" />
          <div className="slot" id="wordSlot">
            <h1 id="h1">
              <span>semperor</span>
              <span className="sr"> Luka Tizić, Frontend Developer</span>
            </h1>
            {/* phones get the name as crisp type instead of particles; the ending still glitches into 404 */}
            <span className="mark" id="mark" aria-hidden="true">
              <span className="mk">
                semp<span className="sfx">eror</span>
              </span>
            </span>
            <Link className="imagine" id="imagineLink" href="/imagine" aria-label="Imagine">
              <span className="hk">Imagine</span>
              <Arrow />
            </Link>
          </div>
          <div className="glow r" />
          <div className="actions">
            <Link className="b w" href="/contact" aria-label="Contact">
              <span className="hk">Contact</span>
              <Arrow className="nudge" />
            </Link>
            <a className="b" href="#projects" aria-label="View projects">
              <span className="hk">View projects</span>
            </a>
          </div>
          <p className="hint" aria-hidden="true">
            <span className="hk" id="hint">
              Move through the letters.
            </span>
          </p>
          <div className="soc">
            <span className="lab" aria-hidden="true">
              <span className="hk">SOCIALS</span>
            </span>
            <div className="ic">
              <a href={LINKS.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                <GitHub />
              </a>
              <a href={LINKS.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <LinkedIn />
              </a>
              <a href={LINKS.discord} aria-label="Discord" target="_blank" rel="noopener noreferrer">
                <Discord />
              </a>
            </div>
          </div>
        </section>

        <section className="sec" id="projects" aria-labelledby="ph">
          <div className="wrap">
            <p className="eyebrow">Selected work</p>
            <h2 id="ph">Projects</h2>
            <p className="intro">A few things I&apos;ve designed and built, most of them live for you to try.</p>

            <div className="feat">
              {lab.map((p) => (
                <article key={p.id} className="card big">
                  <div className="pv">
                    <canvas data-v={p.id} aria-hidden="true" />
                  </div>
                  <div className="body">
                    <h3>
                      {p.title}
                      <span className="new">New</span>
                    </h3>
                    <p>{p.description}</p>
                    <Chips tech={p.tech} />
                    <div className="foot">
                      <a href={p.href}>
                        Open the experience
                        <ArrowUp />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="pgrid">
              {projects.map((p) => (
                <article key={p.title} className="card">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <Chips tech={p.tech} />
                  <div className="foot">
                    {p.live ? (
                      <a href={p.live} target="_blank" rel="noopener noreferrer">
                        Live demo
                        <ArrowUp />
                      </a>
                    ) : p.github ? (
                      <a href={p.github} target="_blank" rel="noopener noreferrer">
                        <GitHub size={16} />
                        View on GitHub
                        <ArrowUp />
                      </a>
                    ) : (
                      <span className="wip">
                        <i />
                        Work in progress
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="chh">
          <div className="wrap">
            <div className="hslot" id="helloSlot" aria-hidden="true" />
            <p className="eyebrow">Contact</p>
            <h2 id="chh">Let&apos;s build something together.</h2>
            <p className="intro">
              Have a project in mind or need a hand with your website? Tell me a bit about it and I&apos;ll get back to
              you.
            </p>
            <div className="avail">
              <i />
              Available for freelance projects
            </div>
            <div className="cta">
              <Link className="b w" href="/contact">
                Send me a message
                <Arrow className="nudge" />
              </Link>
              <button className="b" type="button" onClick={copy}>
                Copy email
              </button>
            </div>
            <div className="mail">
              <span className="mail-in">
                <a className="addr" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
                <span className={`copied${copied ? " on" : ""}`} role="status">
                  {copied}
                </span>
              </span>
            </div>
            <div className="links2">
              <a className="b" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a className="b" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a className="b" href={LINKS.discord} target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

