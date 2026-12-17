import { Anton, Bebas_Neue, Plus_Jakarta_Sans, Syne } from "next/font/google";

export const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
  // Section headings further down the page: not worth a high-priority request that
  // competes with the hero on first load.
  preload: false,
});

// Both are variable fonts: leaving `weight` out loads one file that covers every weight,
// instead of one file per weight. No italic: nothing on the site sets Jakarta in italic.
export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const fontVariables = [
  anton.variable,
  bebasNeue.variable,
  plusJakartaSans.variable,
  syne.variable,
].join(" ");
