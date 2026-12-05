<script>
  import Lightbox from '../../../lib/Lightbox.svelte';
  let viewer;
  let { data } = $props();
</script>
<svelte:head><title>{data.album.title} — Journal</title></svelte:head>
<section>
  <a href="/journal">← Journal</a>
  <h1>{data.album.title}</h1>
  <div class="masonry" class:small={data.album.items.length <= 3} style:--count={data.album.items.length}>
    {#each data.album.items as item, index}
      <figure><button onclick={(event) => viewer.show(index, event.currentTarget)}><img src={item.img} alt={item.alt} width={item.width} height={item.height} loading="lazy" /></button></figure>
    {/each}
  </div>
  <Lightbox bind:this={viewer} items={data.album.items} />
</section>
<style>
  section { width: min(92%,78rem); margin: 5vh auto; }
  a { color: inherit; text-underline-offset: .2em; }
  h1 { font: italic 400 clamp(2.6rem,6vw,5rem)/1.1 Georgia,serif; margin: .4em 0; }
  .masonry { columns: 13rem; column-gap: .55rem; }
  .masonry.small { display: grid; grid-template-columns: repeat(var(--count), minmax(0, 1fr)); gap: .55rem; align-items: start; }
  @media (max-width: 600px) { .masonry.small { grid-template-columns: 1fr; } }
  figure { margin: 0 0 .55rem; break-inside: avoid; }
  figure button { display: block; width: 100%; border: 0; padding: 0; background: transparent; cursor: zoom-in; }
  figure img { width: 100%; height: auto; display: block; }
</style>
