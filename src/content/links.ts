/**
 * Every link used on the home page. `null` means the page does not exist yet:
 * the link is shown but inactive. Add a path here to switch it on everywhere.
 * Paths starting with "/" get the language prefix automatically.
 */
export const links = {
  home: "/",
  destinations: "#destinations",
  dayTours: "#day-tours",
  roundTours: "#round-tours",
  tailorMade: "#tailor-made",
  about: null,
  contact: null,
  inquire: null,
  allDestinations: null,
  allDayTours: null,
  allRoundTours: null,
  allPackages: null,
  tourDetails: null,
  tailorMadeForm: null,
  terms: null,
  privacy: null,
} satisfies Record<string, string | null>;

export type LinkKey = keyof typeof links;
