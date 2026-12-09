import Link from "next/link";
import { Dust } from "./components/dust";
import { Arrow } from "./components/icons";
import { MissingPath } from "./components/missing-path";
import { SiteNav } from "./components/site-nav";

export default function NotFound() {
  return (
    <>
      <Dust density={0.8} />
      <SiteNav />
      <main className="page grid min-h-[100svh] place-items-center px-6 py-32 text-center">
        <div>
          <p className="eyebrow rise">Error</p>
          <h1 className="mt-4 text-[clamp(64px,14vw,180px)] leading-none text-zinc-100 rise">
            semp<span className="text-[#ff3b4e]">404</span>
          </h1>
          <div className="mx-auto mt-8 w-fit max-w-full rounded-xl border border-[#ff3b4e]/40 bg-[#050505]/90 px-4 py-3 text-left font-mono text-[13px] leading-[1.7] text-zinc-300 rise-2">
            <p>
              <span className="text-zinc-500">$ </span>curl semperor.dev<MissingPath />
            </p>
            <p className="text-[#ff3b4e]">404 Not Found</p>
            <p className="text-zinc-500">nothing to restore here.</p>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3 rise-3">
            <Link className="b w" href="/">
              Back home
              <Arrow className="nudge" />
            </Link>
            <Link className="b" href="/contact">
              Tell me what you were looking for
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
