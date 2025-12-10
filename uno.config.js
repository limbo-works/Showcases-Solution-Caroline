import { defineConfig } from "unocss";

export default defineConfig({
  theme: {
    fontFamily: {
      moderat: ["moderat"],
    },
  },
  shortcuts: {
    // Custom font combinations
    "heading-primary": "font-display font-bold text-4xl",
    "heading-secondary": "font-display font-semibold text-2xl",
    "body-text": "font-body font-normal text-base",
    caption: "font-sans font-light text-sm",
  },
});
