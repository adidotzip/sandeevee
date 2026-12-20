<script lang="ts">
  import { Carousel, CarouselItem } from "noph-ui";
  export let artwork: { src: string; title: string; kind?: string }[] = [];
</script>

<div class="art-shelf">
  <div class="carousel-frame" data-lenis-prevent>
    <Carousel label="Sandeevee artwork" variant="uncontained">
      {#each artwork as art (art.title)}
        <CarouselItem type="button" label={null} aria-label={art.title} image={art.src} onclick={() => window.dispatchEvent(new CustomEvent("art-preview", { detail: art }))} />
      {/each}
    </Carousel>
  </div>
</div>

<style>
  .art-shelf { inline-size: 100%; max-inline-size: 100%; --np-carousel-item-height: 13rem; --np-carousel-item-width: 13rem; }
  .carousel-frame { position: relative; overflow: hidden; border-radius: 22px; border: 1px solid var(--m3c-outline-variant); background: var(--m3c-surface-container-low); isolation: isolate; }
  @media (max-width: 620px) { .art-shelf { --np-carousel-item-height: 10rem; --np-carousel-item-width: 10rem; } .carousel-frame { border-radius: 17px; } }
</style>