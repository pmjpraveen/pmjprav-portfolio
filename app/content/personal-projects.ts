export type PersonalProject = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  /** Omit for a private project: no link is shown. */
  url?: string;
  /** Shown as the link label, e.g. "Visit getalong.xyz". */
  host?: string;
  thumbnail: string;
  imageAlt: string;
  platform?: string;
  highlights?: string[];
  screenshots?: { src: string; alt: string; width: number; height: number }[];
};

export const personalProjects: PersonalProject[] = [
  {
    slug: "getalong",
    number: "01",
    title: "Along",
    category: "Consumer · Travel app",
    description:
      "A free app for planning group trips and splitting expenses. Everyone works from the same itinerary, splits are exact, and the app finds the fewest payments to settle up.",
    url: "https://getalong.xyz",
    host: "getalong.xyz",
    thumbnail: "/projects/getalong/tile.webp",
    imageAlt: "Along: Plan the trip, split the costs together. The home screen on an iPhone over a painted mountain meadow",
    platform: "iPhone, Android",
    highlights: [
      "Plan together. A day-by-day itinerary with maps, edits, moves and undo. Changes show for everyone straight away.",
      "Split exactly. Equally, by amounts, by percentage or by shares, exact to the last unit.",
      "Settle up simply. The app finds the fewest payments that square the group.",
      "Keep the memories. Photos, notes and Google Photos links, plus a travel stamp for every finished trip.",
    ],
    screenshots: [
      { src: "/projects/getalong/home.jpg", alt: "Along home screen listing trips", width: 720, height: 1565 },
      { src: "/projects/getalong/plan.jpg", alt: "Along day-by-day trip plan", width: 720, height: 1565 },
      { src: "/projects/getalong/balances.jpg", alt: "Along balances showing who owes whom", width: 720, height: 1565 },
    ],
  },
  {
    slug: "knockout",
    number: "02",
    title: "Knockout",
    category: "Web app · Tournaments",
    description: "A web app for running tournaments.",
    url: "https://knockout-nu.vercel.app",
    host: "knockout-nu.vercel.app",
    thumbnail: "/projects/knockout/tile.webp",
    imageAlt: "Knockout, the tournament app: the log-in screen",
  },
  {
    slug: "wicktrade",
    number: "03",
    title: "Wick",
    category: "Web app · Trading",
    description:
      "A trading workspace for Indian markets. Candlestick charts, indicators and a live news and filings feed for the same symbol sit side by side on one screen.",
    thumbnail: "/projects/wicktrade/tile.webp",
    imageAlt: "Wick, the trading app: a Nifty 50 candlestick chart with indicators beside a news feed",
  },
];
