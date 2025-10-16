import { fileURLToPath } from "node:url";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@unocss/nuxt", "@nuxt/image", "nuxt-directus"],
  directus: {
    url: "https://dev-limbo-lite-be.azurewebsites.net/",
  },
});
