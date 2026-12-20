<script lang="ts">
  import { Carousel, CarouselItem } from "noph-ui";
  export let artwork: { src: string; title: string; kind?: string }[] = [];
</script>

<div class="art-shelf">
  <Carousel label="Sandeevee artwork" variant="uncontained">
    {#each artwork as art (art.title)}
      <CarouselItem type="button" label={art.title} image={art.src} onclick={() => window.dispatchEvent(new CustomEvent("art-preview", { detail: art }))} />
    {/each}
  </Carousel>
</div>

<style>
  .art-shelf { inline-size: 100%; max-inline-size: 100%; --np-carousel-item-height: 13rem; --np-carousel-item-width: 13rem; }
  @media (max-width: 620px) { .art-shelf { --np-carousel-item-height: 10rem; --np-carousel-item-width: 10rem; } }
</style>