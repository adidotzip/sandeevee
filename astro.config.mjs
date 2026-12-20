import { defineConfig } from "astro/config";
import svelte from "@astrojs/svelte";
import { functionsMixins } from "vite-plugin-functions-mixins";

export default defineConfig({
  integrations: [svelte()],
  vite: {
    plugins: [functionsMixins({ deps: ["m3-svelte"] })]
  }
});
