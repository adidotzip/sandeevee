<script lang="ts">
  import { onMount } from "svelte";
  export let artwork: { src: string; title: string }[] = [];
  let progress = 0;
  let section: HTMLElement;

  onMount(() => {
    const update = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;
      progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, travel)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  });

  $: p = progress;
  $: scale = 0.58 + p * 0.72;
  $: opacity = Math.max(0, 1 - p * 1.35);
</script>

<section class="choreo" bind:this={section} aria-label="Artwork scroll showcase">
  <div class="stage">
    <div class="tiles" style:opacity={opacity} style:transform="translateY({p * -24}px) scale({1 - p * 0.18})">
      {#each artwork.slice(0, 4) as art, i (art.src)}
        <img class="tile tile-{i}" src={art.src} alt={art.title} loading="lazy" />
      {/each}
    </div>
    {#if artwork[0]}
      <img class="hero" src={artwork[0].src} alt={artwork[0].title} style:transform="translate(-50%, -50%) scale({scale})" style:opacity={Math.min(1, 0.2 + p * 1.5)} />
    {/if}
  </div>
</section>

<style>
  .choreo { height: 145vh; position: relative; margin: 0 28px 30px; }
  .stage { position: sticky; top: 8vh; height: 78vh; min-height: 300px; overflow: hidden; border-radius: 22px; background: var(--m3c-surface-container); isolation: isolate; }
  .tiles { position: absolute; inset: 8%; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; will-change: transform, opacity; }
  .tile { width: 100%; height: 100%; min-height: 0; object-fit: cover; border-radius: 16px; }
  .tile-0 { object-position: center; }
  .hero { position: absolute; left: 50%; top: 50%; width: 72%; height: 78%; object-fit: cover; border-radius: 18px; box-shadow: 0 10px 36px #0002; will-change: transform, opacity; }
  @media (max-width: 620px) {
    .choreo { margin: 0 12px 24px; height: 125vh; }
    .stage { top: 7vh; height: 66vh; border-radius: 17px; }
    .tiles { inset: 6%; gap: 7px; }
    .tile { border-radius: 10px; }
    .hero { width: 82%; height: 76%; border-radius: 13px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .choreo { height: auto; }
    .stage { position: relative; top: auto; height: 50vh; }
    .tiles { opacity: 1 !important; transform: none !important; }
    .hero { display: none; }
  }
</style>
