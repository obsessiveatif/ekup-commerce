import { defineConfig } from "astro/config";

export default defineConfig({
  // Site haritası ve kalıcı bağlantılarda kullanılan adres.
  site: process.env.PUBLIC_SITE_URL || "https://ekup-coffee-studio.netlify.app",
  output: "static",

  devToolbar: { enabled: false },
  build: { format: "directory" },
});
