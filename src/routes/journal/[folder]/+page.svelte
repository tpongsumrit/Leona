<script>
  let { data } = $props();
</script>
<svelte:head><title>{data.album.title} — Journal</title></svelte:head>
<section>
  <a href="/journal">← Journal</a>
  <h1>{data.album.title}</h1>
  <div class="masonry">
    {#each data.album.items as item}
      <figure><img src={item.img} alt={item.alt} width={item.width} height={item.height} loading="lazy" /></figure>
    {/each}
  </div>
</section>
<style>
  section { width: min(92%,78rem); margin: 5vh auto; }
  a { color: inherit; text-underline-offset: .2em; }
  h1 { font: italic 400 clamp(2.6rem,6vw,5rem)/1.1 Georgia,serif; margin: .4em 0; }
  .masonry { columns: 13rem; column-gap: .55rem; }
  figure { margin: 0 0 .55rem; break-inside: avoid; }
  figure img { width: 100%; height: auto; display: block; }
</style>
