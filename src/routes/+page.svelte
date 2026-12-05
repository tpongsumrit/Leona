<script>
  import Story from '../lib/Story.svelte';
  import Opening from '../lib/Opening.svelte';
  import { site } from '../lib/site.js';
</script>
<svelte:head><title>{site.name}</title></svelte:head>
<Opening />
<section class="hero">
  <img src={site.hero} alt={site.heroAlt} fetchpriority="high" />
  <div><h1>{site.name}</h1><p>{site.subtitle}</p></div>
</section>
<Story />
<style>
  .hero { position: relative; isolation: isolate; min-height: 78svh; display: flex; align-items: end; padding: 6vw; overflow: hidden; }
  .hero img { position: absolute; z-index: -2; inset: 0 0 0 auto; width: 75%; height: 100%; object-fit: cover; }
  .hero::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg,#141914 15%,transparent 74%),linear-gradient(0deg,#141914,transparent 23%); }
  h1 { margin: 0; font: italic 400 clamp(3.6rem,9vw,9rem)/1 Georgia,serif; letter-spacing: -.06em; }
  p { font-size: 1.15rem; }
  @media (max-width: 600px) { .hero img { width: 100%; } }
</style>
