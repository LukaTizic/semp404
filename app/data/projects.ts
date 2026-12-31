export type Project = {
  title: string;
  description: string;
  tech: string[];
  /** a page on this site, under /lab */
  href?: string;
  live?: string;
  github?: string;
};

/** The full-width card at the top. `id` picks the dot animation drawn by drawPreviews() in the home engine. */
export const featured: (Project & { id: "hole"; isNew?: boolean })[] = [
  {
    id: "hole",
    isNew: true,
    title: "Fall Into a Black Hole",
    description:
      "A scroll story that falls into a black hole rendered live in the browser. Every frame traces light along curved paths, past the glowing disk and the photon sphere, through the event horizon, with live readouts of distance, escape speed and time slowdown.",
    tech: ["webgl", "glsl", "javascript"],
    href: "/lab/black-hole",
  },
];

export const projects: Project[] = [
  {
    title: "Atomarium",
    description:
      "Interactive periodic table where every element opens into an animated atom, showing its protons, neutrons and electrons, what it's used for, and why some atoms are radioactive.",
    tech: ["nextjs", "typescript", "tailwind"],
    live: "https://atomarium.vercel.app/",
  },
  {
    title: "Aeterna E-commerce",
    description:
      "Explore, choose, and buy products effortlessly with a smooth interface and detailed product information for an optimal shopping experience.",
    tech: ["nextjs", "typescript", "tailwind", "prisma", "zod", "stripe"],
    live: "https://aeternaecommerce.vercel.app/",
  },
  {
    title: "Bluedit App",
    description:
      "A developer-focused Q&A platform where users can post questions, get answers, vote, and track technical discussions efficiently.",
    tech: ["nextjs", "typescript", "tailwind", "mongodb", "prismjs", "tinymce", "radix"],
    live: "https://bluedit-six.vercel.app/",
  },
  {
    title: "Inside a Mechanical Watch",
    description:
      "A 3D watch that keeps your local time, with a balance wheel beating six times a second. Scroll and it takes itself apart into labelled layers, then walks you through the mainspring, gear train, escapement and balance.",
    tech: ["threejs", "webgl", "javascript"],
    href: "/lab/watch",
  },
  {
    title: "Aeterna",
    description:
      "High-energy gaming platform with smooth animations, intuitive interface, and dynamic features for thrilling gameplay experiences.",
    tech: ["reactjs", "gsap", "vite", "tailwind"],
    live: "https://aeterna-wine.vercel.app/",
  },
  {
    title: "semper.blue",
    description:
      "My previous portfolio: a dark, code-editor themed site that types out its own address while it loads, opens on a 3D highway of speeding lights, and moves between pages through a file-tree menu, with scroll-reveal projects and a contact form.",
    tech: ["nextjs", "typescript", "tailwind", "threejs", "gsap", "framer-motion"],
    live: "https://semperblue.vercel.app/",
  },
  {
    title: "Seven Octillion",
    description:
      "Interactive explainer of the seven octillion atoms in a human body, drawn as 7,000 dots that sort themselves by where in the universe each kind was made: the Big Bang, exploding massive stars or dying smaller ones.",
    tech: ["nextjs", "typescript", "canvas", "gsap"],
    live: "https://sevenoctillion.vercel.app/",
  },
  {
    title: "Oak & Blade",
    description:
      "Booking app for a neighbourhood barbershop: customers pick a service, a barber and a free time, and the owner sees every chair's day in one live schedule.",
    tech: ["nextjs", "typescript", "tailwind", "zustand", "date-fns", "vitest"],
    live: "https://barbershop-booking-olive.vercel.app/",
  },
  {
    title: "Restate",
    description:
      "Real estate app for iOS and Android: browse and search homes by type, open any property for its photos, facilities, agent and price, and sign in with Google.",
    tech: ["reactnative", "expo", "typescript", "nativewind", "appwrite"],
    github: "https://github.com/LukaTizic/restate_react_native",
  },
  {
    title: "Nebo",
    description:
      "The real night sky over your city, right now: 5,000 stars, the Milky Way, the Moon in its true phase and the planets. Drag to look around, play the night forward, and see when the space station passes over.",
    tech: ["nextjs", "typescript", "canvas", "astronomy-engine"],
    live: "https://nebo-theta.vercel.app/",
  },
  {
    title: "Varadin",
    description:
      "Concept watch with the reversed hands of the Petrovaradin clock tower, built in 3D in the browser and set to your own time. Scroll to turn it, swap the hands and read the engraved caseback.",
    tech: ["nextjs", "typescript", "threejs", "gsap"],
    live: "https://varadin.vercel.app/",
  },
  {
    title: "Asterism",
    description:
      "Type a name and it searches the real stars you can see for the one place where they already spell it, then draws it as a constellation and turns it into a printable poster.",
    tech: ["nextjs", "typescript", "canvas", "gsap"],
    live: "https://asterism-virid.vercel.app/",
  },
  {
    title: "Vreme",
    description:
      "Website for an imaginary café in Novi Sad that follows the city's live weather and hour: rain runs down the window, mist you can wipe away, and the menu changes through the day.",
    tech: ["nextjs", "typescript", "canvas", "open-meteo"],
    live: "https://vreme-vert.vercel.app/",
  },
  {
    title: "Battles That Shaped Europe",
    description:
      "Interactive map of Europe from 2000 BC to today. Drag the timeline to watch the borders change, and open any of 105 famous battles to see who fought, why, and what changed afterwards.",
    tech: ["nextjs", "typescript", "d3"],
    live: "https://battlesthatshapedeurope.vercel.app/",
  },
  {
    title: "Carhub App",
    description:
      "A car rental catalogue where every car is drawn to scale from its real measurements, with a parade of the whole fleet, filters, saved cars, size comparisons and a price calculator.",
    tech: ["nextjs", "typescript", "svg"],
    live: "https://carhub-nextjs-1h3h.vercel.app/",
  },
  {
    title: "Nike App",
    description:
      "Explore Nike’s products in a visually engaging interface, showcasing collections and detailed features for a smooth browsing experience.",
    tech: ["nextjs", "tailwind"],
    live: "https://nike-lukatizic.vercel.app",
  },
  {
    title: "Pokémon App",
    description:
      "Browse and search Pokémon using the API, with detailed descriptions and a simple, engaging interface for fans of all ages.",
    tech: ["reactjs", "framer-motion", "axios"],
    live: "https://pokemon-api-orcin-pi.vercel.app/",
  },
];

export const techLabels: Record<string, string> = {
  nextjs: "Next.js",
  reactjs: "React",
  typescript: "TypeScript",
  tailwind: "Tailwind CSS",
  prisma: "Prisma",
  zod: "Zod",
  stripe: "Stripe",
  mongodb: "MongoDB",
  prismjs: "Prism.js",
  tinymce: "TinyMCE",
  radix: "Radix UI",
  gsap: "GSAP",
  vite: "Vite",
  "framer-motion": "Framer Motion",
  axios: "Axios",
  zustand: "Zustand",
  "date-fns": "date-fns",
  vitest: "Vitest",
  d3: "D3.js",
  canvas: "Canvas",
  threejs: "Three.js",
  "astronomy-engine": "Astronomy Engine",
  "open-meteo": "Open-Meteo API",
  reactnative: "React Native",
  expo: "Expo",
  nativewind: "NativeWind",
  appwrite: "Appwrite",
  svg: "SVG",
  webgl: "WebGL",
  glsl: "GLSL",
  javascript: "JavaScript",
};
