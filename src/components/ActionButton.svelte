<script lang="ts">
  import { Button } from "m3-svelte";

  export let href: string;
</script>

<Button onclick={() => window.open(href, "_blank", "noopener,noreferrer")}>
  <slot />
</Button>
