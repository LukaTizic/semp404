"use client";
import React from "react";

const block = (e: React.SyntheticEvent) => e.preventDefault();

/**
 * A photo that resists casual saving: no right-click menu, no dragging it out, no long-press
 * "Save image" on phones, no selecting it, and a clear layer on top so the browser's image
 * menu never targets the picture itself. A screenshot still works; the sign covers that.
 */
export function ProtectedPhoto({
  src,
  alt,
  width,
  height,
  className = "",
  imgClassName = "",
  priority = false,
  style,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <span
      data-protected=""
      className={`relative block select-none [-webkit-touch-callout:none] ${className}`}
      onContextMenu={block}
      onDragStart={block}
      style={style}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- served as-is, never recompressed */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        draggable={false}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        // @ts-expect-error -- React 18 types don't know fetchpriority yet; browsers do
        fetchpriority={priority ? "high" : undefined}
        className={`pointer-events-none select-none [-webkit-user-drag:none] [-webkit-touch-callout:none] ${imgClassName}`}
      />
      <span aria-hidden="true" className="absolute inset-0" />
    </span>
  );
}
