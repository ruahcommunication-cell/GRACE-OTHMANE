import { defineConfig } from "astro/config"
import react from "@astrojs/react"

export default defineConfig({
  site: "https://graceothmane.fr",
  integrations: [react()],
  trailingSlash: "never",
  // Précharge les pages dès que leurs liens sont visibles : le changement de page est immédiat, même sur mobile
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },
  build: { format: "file" },
})
