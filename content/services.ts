export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    id: "cladding",
    title: "Cladding",
    description:
      "External cladding for residential and commercial builds.",
    image: "/media/services/cladding.png",
    imageAlt: "External cladding installation",
  },
  {
    id: "framing",
    title: "Framing",
    description:
      "Structural framing — straight, square, and ready for lock-up.",
    image: "/media/services/framing.jpeg",
    imageAlt: "Timber framing on construction site",
  },
  {
    id: "decking-pergolas",
    title: "Decking & Pergolas",
    description:
      "Custom decks and pergolas built for durability.",
    image: "/media/services/decking.jpg",
    imageAlt: "Hardwood decking and pergola structure",
  },
  {
    id: "renovations-extensions",
    title: "Renovations & Extensions",
    description:
      "Renovations and extensions from structure through to lock-up.",
    image: "/media/services/renovation.jpeg",
    imageAlt: "Home renovation and extension construction",
  },
  {
    id: "lock-up-fix",
    title: "External Lock-up & Fix",
    description:
      "External lock-up and fix — weathertight and build-ready.",
    image: "/media/services/lock-up.PNG",
    imageAlt: "External lock-up stage on residential project",
  },
  {
    id: "machine-site-support",
    title: "Machine Operating / Site Support",
    description:
      "Machine operating, EWP, earthworks and on-site support.",
    image: "/media/services/site-support.PNG",
    imageAlt: "Machine operating and site support on construction site",
  },
];

export const projectTypes = [
  "New Build — Residential",
  "New Build — Commercial",
  "Extension",
  "Renovation",
  "Cladding",
  "Deck / Pergola",
  "Lock-up & Fix",
  "Machine / Site Support",
  "Other",
] as const;

export type ProjectType = (typeof projectTypes)[number];
