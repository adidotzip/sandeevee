<script lang="ts">
  import { onMount } from "svelte";
  import { Carousel, CarouselItem } from "noph-ui";
  export let artwork: { src: string; title: string; kind?: string }[] = [];
  let canvas: HTMLCanvasElement;
  onMount(() => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 0, height = 0, frame = 0, raf = 0;
    const resize = () => { const scale = Math.min(window.devicePixelRatio || 1, 2); width = canvas.width = Math.max(1, canvas.clientWidth * scale); height = canvas.height = Math.max(1, canvas.clientHeight * scale); };
    const paint = () => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ctx.clearRect(0, 0, width, height);
        const scale = Math.min(window.devicePixelRatio || 1, 2), step = 4 * scale;
        for (let y = 0; y < height; y += step) for (let x = 0; x < width; x += step) {
          const field = (Math.sin(x * .012 + y * .018 + frame * .012) + Math.cos(y * .015 - x * .009 - frame * .008) + 2) / 4;
          const fade = y / height;
          if (field > .58 && fade > .15) { ctx.fillStyle = `rgba(153,33,166,${(field - .58) * .23 * fade})`; ctx.fillRect(x, y, scale, scale); }
        }
        frame++;
      }
      raf = requestAnimationFrame(paint);
    };
    resize(); const observer = new ResizeObserver(resize); observer.observe(canvas); paint();
    return () => { cancelAnimationFrame(raf); observer.disconnect(); };
  });
</script>
<div class="art-shelf">
  <div class="carousel-frame">
    <Carousel label="Sandeevee artwork" variant="uncontained">
      {#each artwork as art (art.title)}
        <CarouselItem type="button" label={art.title} image={art.src} onclick={() => window.dispatchEvent(new CustomEvent("art-preview", { detail: art }))} />
      {/each}
    </Carousel>
    <div class="bottom-dither" aria-hidden="true"><canvas bind:this={canvas}></canvas></div>
  </div>
</div>
<style>
  .art-shelf { inline-size: 100%; max-inline-size: 100%; --np-carousel-item-height: 13rem; --np-carousel-item-width: 13rem; }
  .carousel-frame { position: relative; overflow: hidden; border-radius: 22px; border: 1px solid var(--m3c-outline-variant); background: var(--m3c-surface-container-low); isolation: isolate; }
  .bottom-dither { position: absolute; z-index: 3; inset-inline: 0; bottom: 0; height: 74px; pointer-events: none; background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--m3c-surface) 70%, transparent)); }
  .bottom-dither canvas { display: block; width: 100%; height: 100%; opacity: .8; }
  @media (max-width: 620px) { .art-shelf { --np-carousel-item-height: 10rem; --np-carousel-item-width: 10rem; } .carousel-frame { border-radius: 17px; } .bottom-dither { height: 54px; } }
  @media (prefers-reduced-motion: reduce) { .bottom-dither canvas { opacity: .35; } }
</style>