/**
 * Structure and media for the home page. All wording lives in src/messages.
 * Replace this module with a CMS query later; components only use its types.
 */
type Status = "confirmed" | "unconfirmed";

/** Shown when there is no video. */
export const heroImage = "/images/hero-sigiriya.jpg";

/**
 * Hero background video: H.264 MP4 files in public/videos. `poster` is the frame at `posterTime` seconds,
 * shown until the video gets there. The video opens on black, so this avoids a dark blink.
 * hasSound shows the sound button in the header. Sound starts as soon as the browser allows it.
 */
export type HeroVideoFiles = { desktop: string; mobile: string; poster: string; posterTime: number; hasSound: boolean };
const heroVideoFiles: HeroVideoFiles = {
  desktop: "/videos/hero.mp4", mobile: "/videos/hero-mobile.mp4", poster: "/videos/hero-poster.jpg", posterTime: 1.2, hasSound: true,
};
/** Set to true when Islelore has the right to publish this video. Until then it plays in `npm run dev` only. */
const heroVideoLicensed = false;
export const heroVideo = heroVideoLicensed || process.env.NODE_ENV === "development" ? heroVideoFiles : null;

/** To replace the map, swap this file (square image, transparent or white background). */
export const mapImage = "/images/sri-lanka-map.webp";

export const highlights = [
  { id: "culture", image: "/images/highlight-culture.jpg" },
  { id: "people", image: "/images/highlight-people.jpg" },
  { id: "nature", image: "/images/highlight-nature.jpg" },
] as const;

export const destinationFilters = ["culture", "wildlife", "mountain", "eco"] as const;
export type DestinationFilter = (typeof destinationFilters)[number];

/** Filters and dialog text are drafts: Islelore must review them. */
export const destinations: {
  id: string;
  image: string;
  dialogImage: string;
  filter: DestinationFilter;
  status: Status;
}[] = [
  { id: "yala", image: "/images/destination-yala.jpg", dialogImage: "/images/destination-yala.jpg", filter: "wildlife", status: "unconfirmed" },
  { id: "kandy", image: "/images/destination-kandy.jpg", dialogImage: "/images/destination-kandy.jpg", filter: "culture", status: "unconfirmed" },
  { id: "sigiriya", image: "/images/destination-sigiriya.jpg", dialogImage: "/images/destination-sigiriya.jpg", filter: "culture", status: "unconfirmed" },
  { id: "ella", image: "/images/destination-ella.jpg", dialogImage: "/images/destination-ella.jpg", filter: "mountain", status: "unconfirmed" },
  { id: "mirissa", image: "/images/destination-mirissa.jpg", dialogImage: "/images/dialog-mirissa.jpg", filter: "eco", status: "unconfirmed" },
  { id: "anuradhapura", image: "/images/destination-anuradhapura.jpg", dialogImage: "/images/destination-anuradhapura.jpg", filter: "culture", status: "unconfirmed" },
];

/** The first tour in each list is the featured card. */
export const dayTours: { id: string; image: string; popular?: boolean }[] = [
  { id: "galle", image: "/images/tour-galle-fort.jpg", popular: true },
  { id: "kandy", image: "/images/tour-kandy.jpg" },
  { id: "udawalawe", image: "/images/tour-udawalawe.jpg" },
  { id: "sigiriya", image: "/images/tour-dambulla.jpg" },
];

/** UNCONFIRMED: every duration below must be confirmed before launch. */
const placeholderDuration = { nights: 11, days: 12, status: "unconfirmed" as Status };

export const roundTours: {
  id: string;
  image: string;
  popular?: boolean;
  duration: { nights: number; days: number; status: Status };
}[] = [
  { id: "adventure", image: "/images/tour-waterfall.jpg", popular: true, duration: placeholderDuration },
  { id: "culture", image: "/images/tour-sigiriya.jpg", duration: placeholderDuration },
  { id: "beach", image: "/images/tour-beach.jpg", duration: placeholderDuration },
  { id: "wildlife", image: "/images/tour-wildlife.jpg", duration: placeholderDuration },
];

/** The surf and rafting descriptions are drafts for review. */
/** Wording, including `category`, is in src/messages. */
export const experiences = [
  { id: "safari", image: "/images/experience-safari.jpg" },
  { id: "surf", image: "/images/experience-surf.jpg" },
  { id: "nature", image: "/images/experience-nature.jpg" },
  { id: "diving", image: "/images/experience-diving.jpg" },
  { id: "rafting", image: "/images/experience-rafting.jpg" },
  { id: "tea", image: "/images/experience-tea.jpg" },
  { id: "whales", image: "/images/experience-whales.jpg" },
  { id: "viewpoint", image: "/images/experience-viewpoint.jpg" },
] as const;

/**
 * Real guest reviews only. The whole section stays hidden while this is empty.
 * Never add review or rating structured data without real, sourced reviews.
 */
export type Review = {
  id: string;
  name: string;
  /** Whole stars, 1 to 5 */
  rating: number;
  text: Record<"en" | "it" | "ru", string>;
  avatar?: string;
};
export const reviews: Review[] = [];
