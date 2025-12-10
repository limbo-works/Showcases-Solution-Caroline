import { fileURLToPath } from "node:url";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@unocss/nuxt", "@nuxt/image", "nuxt-directus"],
  app: {
    head: {
      link: [
        {
          rel: "preload",
          href: "/fonts/Moderat-Regular.otf",
          as: "font",
          type: "font/otf",
          crossorigin: "anonymous",
        },
      ],
      meta: [{ name: "format-detection", content: "telephone=no" }],
      htmlAttrs: {
        lang: "en",
      },
    },
  },
  directus: {
    url: "https://dev-limbo-lite-be.azurewebsites.net/",
  },
  css: [fileURLToPath(new URL("./app/assets/css/main.css", import.meta.url))],
});
