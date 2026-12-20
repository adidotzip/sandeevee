<script lang="ts">
  import { Button } from "m3-svelte";

  export let href: string;
  export let children: string;
</script>

<Button onclick={() => window.open(href, "_blank", "noopener,noreferrer")}>
  {children}
</Button>
