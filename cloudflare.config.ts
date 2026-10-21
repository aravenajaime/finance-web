import { defineConfig } from "cf/config";

// Finance by TO BE: sitio estático. Todo lo de public/ se publica tal cual (con las cabeceras de public/_headers)
// en el Worker «tobefinance» (https://tobefinance.aravenajaime69.workers.dev).
export default defineConfig({
	worker: {
		name: "tobefinance",
		compatibilityDate: "2026-10-06",
		assets: { htmlHandling: "auto-trailing-slash", notFoundHandling: "none" },
	},
});
