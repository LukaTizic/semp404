import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Imagine",
  description:
    "Landscape photography by Semperor, shot mostly from the air with a DJI Mini 5 Pro.",
  // Keep the photos out of image search results, so they can't be picked up from there.
  robots: {
    index: true,
    follow: true,
    noimageindex: true,
    googleBot: { index: true, follow: true, noimageindex: true },
  },
};

export default function ImagineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
