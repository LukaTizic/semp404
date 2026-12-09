"use client";
import { usePathname } from "next/navigation";

/** The address that wasn't found, for the 404 page's little terminal. */
export function MissingPath() {
  const path = usePathname();
  return <>{path && path !== "/" ? path : ""}</>;
}
