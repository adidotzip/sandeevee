<script lang="ts">
  import { onMount } from "svelte";
  import { Card } from "noph-ui";

  type Video = {
    title: string;
    link: string;
    thumbnail: string;
    date: string;
  };

  const feedUrl = "https://www.youtube.com/feeds/videos.xml?channel_id=UCdggvaVD692LWmzz0IzLEHA";
  const cacheKey = "sandeevee-video-feed-v1";
  const cacheDuration = 6 * 60 * 60 * 1000;
  let root: HTMLDivElement;
  let videos: Video[] = [];
  let loading = true;
  let started = false;

  function readCache() {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) ?? "null");
      if (Array.isArray(cached?.videos)) {
        videos = cached.videos;
        loading = false;
        return Date.now() - cached.savedAt < cacheDuration;
      }
    } catch {}
    return false;
  }

  async function loadVideos() {
    if (started) return;
    started = true;
    if (readCache()) return;

    try {
      const response = await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(feedUrl));
      if (!response.ok) throw new Error("Unable to load videos");
      const data = await response.json();
      const latest = (data.items ?? []).slice(0, 6).map((item: any) => {
        const id = new URL(item.link).searchParams.get("v") ?? item.guid?.split(":").pop();
        return {
          title: item.title,
          link: item.link,
          thumbnail: item.thumbnail || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : ""),
          date: item.pubDate ? new Date(item.pubDate).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "YouTube"
        };
      }).filter((video: Video) => video.thumbnail && video.link);

      videos = latest;
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), videos: latest }));
      } catch {}
    } catch {
      if (!videos.length) videos = [];
    } finally {
      loading = false;
    }
  }

  onMount(() => {
    const cachedIsFresh = readCache();
    if (cachedIsFresh) {
      started = true;
      return;
    }

    if (!("IntersectionObserver" in window)) {
      loadVideos();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      loadVideos();
    }, { rootMargin: "500px 0px" });

    observer.observe(root);
    return () => observer.disconnect();
  });
</script>

<div class="video-feed" bind:this={root}>
  <div class="video-grid" aria-live="polite">
    {#if loading}
      {#each [1, 2, 3] as item}
        <div class="video-skeleton" aria-hidden="true"></div>
      {/each}
    {:else if videos.length}
      {#each videos as video (video.link)}
        <Card
          type="link"
          variant="outlined"
          href={video.link}
          target="_blank"
          rel="noreferrer"
          image={video.thumbnail}
          headline={video.title}
          supportingText={video.date}
        />
      {/each}
    {:else}
      <a class="empty-state" href="https://www.youtube.com/@sandvee/videos" target="_blank" rel="noreferrer">
        <span class="material-symbols-rounded" aria-hidden="true">smart_display</span>
        <span>Explore Sandvee's animations</span>
        <span class="material-symbols-rounded" aria-hidden="true">open_in_new</span>
      </a>
    {/if}
  </div>
</div>

<style>
  .video-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  .video-grid :global(a) {
    min-width: 0;
    overflow: hidden;
    border-radius: 18px;
    text-decoration: none;
    color: var(--m3c-on-surface);
    background: var(--m3c-surface-container-low);
    transition: border-color .2s ease, background .2s ease;
  }

  .video-grid :global(a:hover) { background: var(--m3c-surface-container); }

  .video-grid :global(img) {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  .video-skeleton {
    aspect-ratio: 16 / 11;
    border-radius: 18px;
    background: var(--m3c-surface-container-high);
    animation: breathe 1.4s ease-in-out infinite alternate;
  }

  .empty-state {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 76px;
    padding: 18px;
    border: 1px solid var(--m3c-outline-variant);
    border-radius: 18px;
    color: var(--m3c-on-surface);
    background: var(--m3c-surface-container-low);
    text-decoration: none;
  }

  .empty-state :last-child { margin-left: auto; color: var(--m3c-on-surface-variant); }
  @keyframes breathe { from { opacity: .55; } to { opacity: 1; } }

  @media (max-width: 760px) {
    .video-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  }

  @media (max-width: 420px) {
    .video-grid { grid-template-columns: 1fr; }
  }

  @media (prefers-reduced-motion: reduce) {
    .video-skeleton { animation: none; }
    .video-grid :global(a) { transition: none; }
  }
</style>
