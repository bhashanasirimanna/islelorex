/**
 * Structure and media for the home page. All wording lives in src/messages.
 * Replace this module with a CMS query later; components only use its types.
 */
type Status = "confirmed" | "unconfirmed";

/** Shown first, and instead of the video when it is missing or cannot play. */
export const heroImage = "/images/hero-sigiriya.jpg";

/**
 * Hero background video: H.264 MP4 files in public/video that Islelore may use.
 * null = photo only. Example: { desktop: "/video/hero.mp4", mobile: "/video/hero-mobile.mp4", hasSound: true }
 * hasSound shows the sound button in the header. Sound starts as soon as the browser allows it.
 */
export type HeroVideoFiles = { desktop: string; mobile: string; hasSound: boolean };
export const heroVideo = null as HeroVideoFiles | null;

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
export const experiences = [
  { id: "surf", image: "/images/experience-surf.jpg" },
  { id: "safari", image: "/images/experience-safari.jpg" },
  { id: "rafting", image: "/images/experience-rafting.jpg" },
] as const;

/** The card that is open when the page loads. */
export const openExperience = "safari";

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
