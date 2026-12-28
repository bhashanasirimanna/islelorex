import { DM_Sans, Forum, Inter } from "next/font/google";
import localFont from "next/font/local";

// Headings, English and Italian. The file has only A-Z, a-z, 0-9, comma, full stop and ©,
// so Forum supplies hyphens, apostrophes and accented letters. No automatic fallback here:
// it would supply them first.
export const presque = localFont({
  src: "../fonts/PresqueElegante.otf",
  weight: "400",
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-presque",
});
// Russian headings, and the characters Presque Elegante does not have.
// Only Latin files are preloaded. Cyrillic files are still included and load
// when a page uses Cyrillic text.
export const forum = Forum({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-forum",
});
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
// Footer only, English and Italian. DM Sans has no Cyrillic.
export const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-dm-sans",
});
