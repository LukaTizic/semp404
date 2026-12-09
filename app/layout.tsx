import "../global.css";
import "./semp.css";
import { Inter } from "@next/font/google";
import LocalFont from "@next/font/local";
import { Metadata } from "next";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { Analytics } from "./components/analytics";

const description =
  "Luka Tizić is a frontend developer from Serbia building fast, responsive websites and web apps with React, Next.js and TypeScript. Available for freelance projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://semperor.dev"),
  title: {
    default: "Luka Tizić - Frontend Developer",
    template: "%s · Luka Tizić",
  },
  description,
  authors: [{ name: "Luka Tizić", url: "https://semperor.dev" }],
  keywords: [
    "Luka Tizić",
    "frontend developer",
    "React developer",
    "Next.js developer",
    "web developer Serbia",
    "freelance web developer",
  ],
  openGraph: {
    title: "Luka Tizić - Frontend Developer",
    description,
    url: "/",
    siteName: "semperor",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "semperor - Luka Tizić, Frontend Developer",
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
    title: "Luka Tizić - Frontend Developer",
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

// Roman inscription capitals for the SEMPER mark (Cinzel, SIL Open Font License)
const roman = LocalFont({
  src: "../public/fonts/Cinzel-SemiBold.woff2",
  variable: "--font-roman",
  weight: "600",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={[inter.variable, calSans.variable, roman.variable].join(" ")}>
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
