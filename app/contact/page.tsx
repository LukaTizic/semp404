import { Metadata } from "next";
import { ContactForm } from "../components/contactForm";
import { Dust } from "../components/dust";
import { Discord, GitHub, LinkedIn, Mail } from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Luka Tizić, freelance frontend developer: new websites, web apps and redesigns.",
};

const direct = [
  { icon: <Mail />, href: "mailto:lukatizic7@gmail.com", label: "Email", handle: "lukatizic7@gmail.com" },
  {
    icon: <LinkedIn />,
    href: "https://www.linkedin.com/in/luka-tizi%C4%87-529a1b240/",
    label: "LinkedIn",
    handle: "Luka Tizić",
  },
  { icon: <GitHub />, href: "https://github.com/LukaTizic", label: "GitHub", handle: "@LukaTizic" },
  { icon: <Discord />, href: "https://discord.gg/eSaDWyuUwS", label: "Discord", handle: "Join my server" },
];

export default function Contact() {
  return (
    <div className="shell">
      <Dust density={0.8} />
      <SiteNav />
      <main className="page max-w-6xl px-6 pt-32 pb-24 mx-auto md:pt-40 lg:px-8">
        {/* Phones: intro, form, direct links. Desktop: intro and links on the left, form on the right. */}
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-5 lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <section className="lg:col-span-2 lg:row-start-1 rise">
            <p className="eyebrow">Contact</p>
            <h1 className="mt-4 text-4xl text-zinc-100 sm:text-5xl">Let&apos;s build something together.</h1>
            <p className="mt-6 leading-relaxed text-zinc-400">
              Have a project in mind or need a hand with your website? Tell me a bit about it and I&apos;ll get back
              to you.
            </p>
            <div className="avail mt-8">
              <i />
              Available for freelance projects
            </div>
          </section>

          <section
            className="lg:col-span-3 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col rise-2"
            aria-label="Contact form"
          >
            {/* On desktop the card stretches to the left column's height and the message box takes up the slack */}
            <div className="panel p-6 sm:p-8 lg:flex lg:flex-1 lg:flex-col">
              <h2 className="text-2xl text-zinc-100">Send me a message</h2>
              <p className="mt-1 mb-8 text-sm text-zinc-500">It goes straight to my inbox.</p>
              <ContactForm />
            </div>
          </section>

          <section className="lg:col-span-2 lg:row-start-2 rise-3" aria-label="Other ways to reach me">
            <p className="mb-4 text-sm text-zinc-500">Or reach me directly</p>
            <ul className="space-y-3 direct">
              {direct.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    <span className="ico">{s.icon}</span>
                    <span className="flex flex-col min-w-0 leading-snug">
                      <span className="text-xs text-zinc-500">{s.label}</span>
                      <span className="truncate text-zinc-200">{s.handle}</span>
                    </span>
                    <svg className="arr" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 11 11 5M6 5h5v5" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
