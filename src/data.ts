/** One person Cosign returned for the question. */
export interface Person {
  id: string;
  name: string;
  initials: string;
  hue: number;
  /** Public profile photo in public/avatars, when one could be matched to this person. */
  photo?: string;
  verified?: boolean;
  headline: string;
  why: string;
  signals: string[];
  /** Companies on the public profile, newest first. */
  path: { company: string; role: string }[];
  /** The part of their path the intro request names. */
  hook: string;
  /** Tags that the refinements below match against. */
  tags: string[];
}

export const people: Person[] = [
  {
    id: "paul",
    name: "Paul Ghio",
    initials: "PG",
    hue: 35,
    headline: "0→1 builder and growth leader for marketplaces and consumer products",
    why: "Scaled Creative Market 21× through to its acquisition, after product and growth roles at Yelp, Shutterstock and Autodesk.",
    signals: ["Founder", "Scaled to acquisition", "Marketplaces"],
    path: [
      { company: "Creative Market", role: "Growth, through acquisition" },
      { company: "Shutterstock", role: "Product" },
      { company: "Yelp", role: "Product" },
      { company: "Autodesk", role: "Product" },
    ],
    hook: "taking Creative Market from early growth to an acquisition",
    tags: ["founder", "growth"],
  },
  {
    id: "sean",
    name: "Sean Ellis",
    initials: "SE",
    hue: 200,
    photo: "/avatars/sean.jpg",
    headline: "Growth advisor, GoPractice partner, co-author of Hacking Growth",
    why: "Founded two companies and now advises teams on growth strategy, product-market fit and experiments.",
    signals: ["Founded 2 companies", "Advisor", "Product-market fit"],
    path: [
      { company: "GoPractice", role: "Partner" },
      { company: "Hacking Growth", role: "Co-author" },
    ],
    hook: "founding two companies and helping teams find product-market fit",
    tags: ["founder", "growth", "advisor"],
  },
  {
    id: "josh",
    name: "Josh Puckett",
    initials: "JP",
    hue: 280,
    photo: "/avatars/josh.jpg",
    verified: true,
    headline: "Co-founder of Iteration, a design practice for early-stage founders",
    why: "Led design at scaled technology companies and now partners with early-stage founders, so he sees growth through a design lens.",
    signals: ["Co-founder", "Design leader", "Works with early teams"],
    path: [
      { company: "Iteration", role: "Co-founder" },
      { company: "Dropbox", role: "Design" },
    ],
    hook: "leading design at scale and now working with early-stage founders",
    tags: ["founder", "design"],
  },
];

/** Refinements shown under an answer. Each one reorders or narrows the same results. */
export const refinements = [
  { id: "design", label: "Design-led companies", tag: "design" },
  { id: "founders", label: "Founders only", tag: "founder" },
  { id: "advisors", label: "Open to advising", tag: "advisor" },
] as const;

/** Pinned pages in the sidebar. `icon` names the Iconoir glyph each one uses. */
export const pinned = [
  { label: "Goals", icon: "goals" },
  { label: "About me", icon: "me" },
  { label: "Discover", icon: "discover" },
  { label: "My network", icon: "network" },
] as const;

/** The person asking. */
export const me = { name: "Marvin Kaunda", initials: "MK", photo: "/avatars/marvin.jpg" };

/** Earlier questions in the sidebar. The first one is open when the page loads. */
export const recent = [
  { id: "c1", title: "Founders a stage ahead on growth" },
  { id: "c2", title: "Design leads who joined at seed" },
  { id: "c3", title: "Angels in European B2B SaaS" },
];

/** Starting points on an empty question. */
export const suggestions = [
  "Founders who scaled a marketplace",
  "Design leaders who advise early teams",
  "People who wrote about product-market fit",
];

export const askerContext = [
  { label: "Founder, Better Design" },
  { label: "Vlerick, MSc International Management, 2021" },
];

export const question =
  "Growing a product or company. Find founders a stage ahead who have navigated growing pains like ours.";

/** Draft for an intro request, written from what Cosign knows about both people. */
export function draftIntro(p: Person): string {
  const first = p.name.split(" ")[0];
  return `Hi ${first}, I'm Marvin, founder of Better Design. We're working through the growing pains of scaling our product. Your experience ${p.hook} is close to what we face now. Would you be open to a 20-minute call in the next few weeks?`;
}
