import react from "@astrojs/react";
import { defineConfig, fontProviders } from "astro/config";

const weights = [400, 500, 600];
const subsets = ["latin", "latin-ext"];

export default defineConfig({
  // Used for absolute links in llms.txt, profile.md, resume.json and the structured data.
  site: "https://martin-zaklasnik.vercel.app",
  integrations: [react()],
  fonts: [
    {
      name: "Bricolage Grotesque",
      cssVariable: "--font-display",
      provider: fontProviders.google(),
      weights,
      styles: ["normal"],
      subsets,
    },
    {
      name: "Onest",
      cssVariable: "--font-text",
      provider: fontProviders.google(),
      weights,
      styles: ["normal"],
      subsets,
    },
  ],
});
