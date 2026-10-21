import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

// El sitio está en public/ y se publica tal cual, sin empaquetar.
export default defineConfig({
	plugins: [cloudflare()],
});
