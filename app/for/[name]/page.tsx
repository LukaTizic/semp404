import type { Metadata } from "next";
import Home from "../../page";

/**
 * Personal links: /for/acme shows the normal homepage, but appears as its own
 * page in Vercel Analytics, so you can see if a specific client opened it.
 * Use one short name per person or company you send the portfolio to.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function PersonalLink() {
  return <Home />;
}
