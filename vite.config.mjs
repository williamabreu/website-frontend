import { defineConfig } from "vite"
import vike from "vike/plugin"
import { vercel } from "vite-plugin-vercel/vite"

export default defineConfig({
  plugins: [vike(), vercel()],
})
