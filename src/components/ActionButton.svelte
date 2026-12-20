<script lang="ts">
  import { Button } from "m3-svelte";

  export let href: string;
</script>

<Button variant="filled" {href} target="_blank" rel="noreferrer">
  <slot />
</Button>
