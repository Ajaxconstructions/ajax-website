export const siteConfig = {
  name: "Ajax Construction",
  tagline: "Precision Built. Melbourne Made.",
  heroSubheading:
    "Residential & Commercial Carpentry, Cladding & Construction Support.",
  description:
    "Premium carpentry, cladding and construction support across Melbourne — residential and commercial.",
  phone: "0476 058 128",
  email: "Ajaxconstructions@outlook.com",
  location: "Melbourne, Victoria",
  heroVideo: "/media/hero/hero-loop.mp4",
  aboutImage: "/media/about/team.jpeg",
};

export const motorsportPartnership = {
  label: "Motorsport Partnership",
  title: "Jensen Shearer · Porsche GT4",
  description:
    "Ajax Construction partners with Jensen Shearer and the Porsche GT4 program — the same precision, discipline and finish quality from the track to the job site.",
  images: [
    {
      src: "/media/motorsport/jensen-main.jpeg",
      alt: "Jensen Shearer Porsche GT4 — Ajax Construction motorsport partnership",
    },
    {
      src: "/media/motorsport/jensen-side.jpeg",
      alt: "Jensen Shearer Porsche GT4 on track",
    },
  ] as const,
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#recent-work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const trustItems = [
  "Residential & Commercial",
  "Fully Insured",
  "Licensed EWP Operator",
  "Melbourne Based",
  "Reliable On-Site Crew",
] as const;

export const whyChooseUs = [
  {
    title: "Premium Workmanship",
    statement:
      "Clean lock-up, precise fixing, and finish work — built to a standard you can see on every job.",
  },
  {
    title: "Reliability",
    statement:
      "Clear communication, consistent site presence, and work delivered when it matters.",
  },
  {
    title: "Modern Methods",
    statement:
      "Current techniques and safe practices suited to complex residential and commercial builds.",
  },
  {
    title: "End-to-End Support",
    statement:
      "Framing, cladding, lock-up, machine operating and site support — one capable crew.",
  },
] as const;
