import "../global.css";
import "./semp.css";
import { Inter } from "@next/font/google";
import LocalFont from "@next/font/local";
import { Metadata } from "next";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { Analytics } from "./components/analytics";

const description =
  "Semperor is a frontend developer from Serbia building fast, responsive websites and web apps with React, Next.js and TypeScript. Available for freelance projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://semperor.dev"),
  title: {
    default: "Semperor - Frontend Developer",
    template: "%s · Semperor",
  },
  description,
  authors: [{ name: "Semperor", url: "https://semperor.dev" }],
  keywords: [
    "Semperor",
    "frontend developer",
    "React developer",
    "Next.js developer",
    "web developer Serbia",
    "freelance web developer",
  ],
  openGraph: {
    title: "Semperor - Frontend Developer",
    description,
    url: "/",
    siteName: "Semperor",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "semperor, frontend developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Semperor - Frontend Developer",
    description,
    card: "summary_large_image",
    images: ["/og.png"],
  },
  icons: {
    shortcut: "/favicon.ico",
  },
};
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

const calSans = LocalFont({
  src: "../public/fonts/CalSans-SemiBold.ttf",
  variable: "--font-calsans",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={[inter.variable, calSans.variable].join(" ")}>
      <head>
        <Analytics />
      </head>
      <body
        className={process.env.NODE_ENV === "development" ? "debug-screens" : undefined}
      >
        {children}
        <VercelAnalytics />
      </body>
    </html>
  );
}
