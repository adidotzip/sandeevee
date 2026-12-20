<script lang="ts">
  import { onMount } from "svelte";
  import { Carousel, CarouselItem } from "noph-ui";

  let scroller: HTMLDivElement;

  onMount(() => {
    if (scroller && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scroller.style.scrollBehavior = "smooth";
    }
  });

  export let artwork: { src: string; title: string; kind?: string }[] = [];
</script>

<div class="art-shelf" data-lenis-prevent>
  <div class="carousel-frame">
    <Carousel
      label="Sandeevee artwork"
      variant="uncontained"
      orientation="horizontal"
      snap={false}
      role="region"
      bind:scroller={scroller}
    >
      {#each artwork as art (art.title)}
        <CarouselItem
          type="button"
          label={null}
          aria-label={art.title}
          image={art.src}
          onclick={() => window.dispatchEvent(new CustomEvent("art-preview", { detail: art }))}
          --np-carousel-item-container-shape="20px"
        />
      {/each}
    </Carousel>
  </div>
</div>

<style>
  .art-shelf {
    inline-size: 100%;
    max-inline-size: 100%;
    touch-action: pan-x pan-y;
    overscroll-behavior-x: contain;
    --np-carousel-item-height: 13rem;
    --np-carousel-item-width: 13rem;
    --np-carousel-padding: 0.75rem;
    --np-carousel-item-spacing: 0.75rem;
  }

  .carousel-frame {
    inline-size: 100%;
    max-inline-size: 100%;
    overflow: hidden;
    border: 1px solid var(--m3c-outline-variant);
    border-radius: 22px;
    background: var(--m3c-surface-container-low);
    isolation: isolate;
  }

  @media (max-width: 620px) {
    .art-shelf {
      --np-carousel-item-height: 10rem;
      --np-carousel-item-width: 10rem;
      --np-carousel-padding: 0.5rem;
    }

    .carousel-frame {
      border-radius: 17px;
    }
  }
</style>
