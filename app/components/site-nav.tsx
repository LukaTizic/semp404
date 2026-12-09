"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * The bar across the top of every page, with the semperor logo (it flips to semp404 on hover).
 * On the home page it stays clear over the hero; everywhere else it turns solid as soon as the page moves.
 * The labels sit in .hk spans so the once-per-visit "hack" on the home page can scramble them too.
 */
export function SiteNav({ home = false }: { home?: boolean }) {
  const path = usePathname();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const check = () => setSolid(window.scrollY > (home ? window.innerHeight * 0.6 : 8));
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [home]);

  const links = [
    { href: home ? "#projects" : "/#projects", label: "Projects" },
    { href: "/imagine", label: "Imagine" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className={`top${home ? " home" : ""}${solid ? " solid" : ""}`}>
      <nav aria-label="Main">
        {home ? (
          <a className="logo" href="#home" aria-label="semperor, back to top">
            <LogoWord />
          </a>
        ) : (
          <Link className="logo" href="/" aria-label="semperor, home">
            <LogoWord />
          </Link>
        )}
        <div className="links">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              aria-label={l.label}
              aria-current={path === l.href ? "page" : undefined}
            >
              <span className="hk">{l.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

function LogoWord() {
  return (
    <>
      semp
      <span className="swap" aria-hidden="true">
        <span className="s-a">eror</span>
        <span className="s-b">404</span>
      </span>
    </>
  );
}
