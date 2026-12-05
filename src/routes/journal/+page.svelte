<script>
  import { collections } from '../../lib/collections.js';
  let active = $state(0);
</script>
<svelte:head><title>Journal — Field Studio</title></svelte:head>
<section>
  <h1>Journal</h1>
  <div class="covers">
    {#each collections as album, i}
      <button type="button" class:active={i === active} onfocus={() => active = i}
        onpointerenter={() => active = i} onclick={() => active = i}>
        <img src={album.cover} alt="" /><span>{album.title}</span>
      </button>
    {/each}
  </div>
</section>
<style>
  section { width: min(90%,78rem); margin: 6vh auto; }
  h1 { font: italic 400 clamp(3rem,7vw,6rem)/1 Georgia,serif; margin: 0 0 1.5rem; }
  .covers { display: flex; gap: .5rem; height: min(60vh,32rem); }
  .covers > * { flex: 1; min-width: 0; position: relative; overflow: hidden; padding: 0; border: 0; background: #27312a; color: #fff7e9; cursor: pointer; transition: flex .5s ease; }
  .covers .active { flex: 4; }
  img { width: 100%; height: 100%; object-fit: cover; }
  span { position: absolute; inset: auto 0 0; padding: 2rem 1rem 1rem; font: italic clamp(1.2rem,3vw,2.6rem) Georgia,serif; text-align: left; background: linear-gradient(transparent,#111a); }
  @media(max-width: 600px) { .covers { flex-direction: column; height: 68svh; } .covers > * { min-height: 3rem; } }
  @media(prefers-reduced-motion: reduce) { .covers > * { transition: none; } }
</style>
