<script lang="ts">
  import { Button } from "m3-svelte";

  export let href: string;
</script>

<Button variant="filled" onclick={() => window.open(href, "_blank", "noopener,noreferrer")}>
  <slot />
</Button>

<style>
  :global(button) {
    font-family: inherit;
  }
</style>
