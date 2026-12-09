"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { Dust } from "../components/dust";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { photos } from "./photos";
import { ProtectedPhoto } from "./protected-photo";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Imagine() {
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();

  const show = useCallback((i: number) => {
    setDir(0);
    setOpen(i);
  }, []);

  const go = useCallback((step: number) => {
    setDir(step);
    setOpen((i) => (i === null ? i : (i + step + photos.length) % photos.length));
  }, []);

  const close = useCallback(() => {
    setOpen((i) => {
      if (i !== null) requestAnimationFrame(() => tiles.current[i]?.focus());
      return null;
    });
  }, []);

  // Ctrl/Cmd+S would save the whole page with its photos; not on this page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const [feature, ...rest] = photos;

  return (
    <div className="relative min-h-screen text-white">
      <Dust density={0.45} />
      <SiteNav />

      <main className="page max-w-6xl px-6 pt-32 pb-24 mx-auto md:pt-40 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <p className="eyebrow">Away from the screen</p>
          <h1 className="mt-4 text-4xl font-display text-zinc-100 sm:text-5xl">
            Imagine
          </h1>
          <p className="mt-5 leading-relaxed text-zinc-400">
            Landscapes I&apos;ve shot, mostly from the air with my DJI Mini 5
            Pro. Open any photo to see it full screen.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-14"
        >
          <Tile index={0} onOpen={show} tiles={tiles} feature>
            <ProtectedPhoto
              {...feature}
              priority
              className="sm:aspect-[16/10]"
              imgClassName="w-full h-auto sm:h-full sm:object-cover sm:object-bottom duration-700 ease-out group-hover:scale-[1.02]"
            />
          </Tile>
        </motion.div>

        <div className="gap-5 mt-5 columns-1 sm:columns-2 lg:columns-3">
          {rest.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="mb-5 break-inside-avoid"
            >
              <Tile index={i + 1} onOpen={show} tiles={tiles}>
                <ProtectedPhoto
                  {...photo}
                  imgClassName="w-full h-auto duration-700 ease-out group-hover:scale-[1.03]"
                />
              </Tile>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-sm text-zinc-500">
          All photos &copy; Semperor. If you&apos;d like to use one,{" "}
          <Link
            href="/contact"
            className="underline duration-200 text-zinc-300 underline-offset-4 decoration-zinc-600 hover:text-white hover:decoration-zinc-300"
          >
            get in touch
          </Link>
          .
        </p>
      </main>
      <SiteFooter />

      <AnimatePresence>
        {open !== null && (
          <Viewer
            index={open}
            dir={dir}
            reduce={!!reduce}
            onClose={close}
            onStep={go}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Tile({
  index,
  onOpen,
  tiles,
  feature = false,
  children,
}: {
  index: number;
  onOpen: (i: number) => void;
  tiles: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  feature?: boolean;
  children: React.ReactNode;
}) {
  const photo = photos[index];
  return (
    <button
      type="button"
      ref={(el) => {
        tiles.current[index] = el;
      }}
      onClick={() => onOpen(index)}
      aria-label={`Open "${photo.title}" full screen`}
      className="relative block w-full overflow-hidden text-left border group rounded-[18px] border-zinc-800 bg-zinc-900/40 duration-500 hover:border-zinc-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030303]"
    >
      {children}
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 duration-500 opacity-0 pointer-events-none bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-5">
        <span className={`font-display text-zinc-100 ${feature ? "text-2xl" : "text-lg"}`}>
          {photo.title}
        </span>
        <Expand size={16} aria-hidden="true" className="mb-1 shrink-0 text-zinc-300" />
      </span>
    </button>
  );
}

function Viewer({
  index,
  dir,
  reduce,
  onClose,
  onStep,
}: {
  index: number;
  dir: number;
  reduce: boolean;
  onClose: () => void;
  onStep: (step: number) => void;
}) {
  const photo = photos[index];
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Lock the page behind, focus the close button, and keep Tab inside the viewer.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
      else if (e.key === "Tab" && dialog.current) {
        const items = Array.from(dialog.current.querySelectorAll<HTMLElement>("button"));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  // Warm up the neighbours so stepping through feels instant.
  useEffect(() => {
    for (const step of [1, -1]) {
      const img = new Image();
      img.src = photos[(index + step + photos.length) % photos.length].src;
    }
  }, [index]);

  const slide = reduce ? 0 : 70;

  return (
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.title}, photo ${index + 1} of ${photos.length}`}
      className="fixed inset-0 z-[100] flex flex-col bg-black/[0.97] backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <p className="font-mono text-sm tabular-nums text-zinc-400" aria-hidden="true">
          {pad(index + 1)} <span className="text-zinc-600">/ {pad(photos.length)}</span>
        </p>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid w-11 h-11 duration-200 rounded-full place-items-center text-zinc-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300"
        >
          <X size={22} />
        </button>
      </div>

      <div
        className="relative flex-1 min-h-0 mx-2 sm:mx-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0, x: dir * slide }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -dir * slide }}
            transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="max-w-full max-h-full pointer-events-auto touch-pan-y"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70 || info.velocity.x < -500) onStep(1);
                else if (info.offset.x > 70 || info.velocity.x > 500) onStep(-1);
              }}
            >
              <ProtectedPhoto
                {...photo}
                priority
                imgClassName="block w-auto h-auto max-w-[calc(100vw-1rem)] sm:max-w-[calc(100vw-10rem)] max-h-[calc(100dvh-8.5rem)] object-contain rounded-md"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:justify-center sm:px-6 sm:py-4">
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Previous photo"
          className="grid w-11 h-11 duration-200 border rounded-full place-items-center border-zinc-800 text-zinc-300 hover:border-zinc-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 sm:fixed sm:left-5 sm:top-1/2 sm:-translate-y-1/2 sm:bg-black/40"
        >
          <ArrowLeft size={18} />
        </button>
        <p className="text-base text-center truncate font-display text-zinc-200 sm:text-lg" aria-live="polite">
          {photo.title}
        </p>
        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Next photo"
          className="grid w-11 h-11 duration-200 border rounded-full place-items-center border-zinc-800 text-zinc-300 hover:border-zinc-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 sm:fixed sm:right-5 sm:top-1/2 sm:-translate-y-1/2 sm:bg-black/40"
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}
