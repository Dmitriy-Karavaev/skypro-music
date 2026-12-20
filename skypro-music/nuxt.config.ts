// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/test-utils", "@nuxt/eslint", "@pinia/nuxt", "@nuxt/image"],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/styles/style.css'],
   vite: {
    vue: {
      template: {
        transformAssetUrls: {
          includeAbsolute: false,
        },
      },
    },
  },
})
