import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Vite = the dev server + bundler. These two plugins add React (JSX) and Tailwind.
// The site is served from the root of its domain on Vercel, so base is "/".
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
});
