import { withContentlayer } from "next-contentlayer";

/** @type {import('next').NextConfig} */
const nextConfig = {
	pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
	experimental: {
		mdxRs: true,
	},
	async redirects() {
		return [
			// The photo page was briefly at /photography before it became Imagine.
			{ source: "/photography", destination: "/imagine", permanent: true },
			// Projects now live on the home page.
			{ source: "/projects", destination: "/#projects", permanent: false },
		];
	},
	// The two lab pieces are plain HTML pages in public/lab, served at tidy addresses.
	async rewrites() {
		return [
			{ source: "/lab/black-hole", destination: "/lab/black-hole/index.html" },
			{ source: "/lab/watch", destination: "/lab/watch/index.html" },
		];
	},
};

export default withContentlayer(nextConfig);
