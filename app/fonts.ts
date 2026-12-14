import { DM_Sans, Poppins } from "next/font/google";
export const displayFont = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--rb-font-display",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

export const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--rb-font-body",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});
