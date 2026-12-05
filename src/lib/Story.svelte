<script>
  import BlurText from './BlurText.svelte';
</script>
<section aria-label="Studio journal">
  <blockquote><BlurText text="“A little distance changes the way a shape looks.”" /></blockquote>
  <figure>
    <img src="/art/solstice" alt="Copper and amber curves meeting a pale disk" loading="lazy" width="720" height="960" />
    <figcaption><h2><BlurText text="Late light" /></h2><p>A study of warm paper, a low sun, and the line where two colors meet.</p></figcaption>
  </figure>
</section>
<style>
  section { padding: 5vw 7vw 9vw; background: radial-gradient(ellipse at 80% 65%,#7c604432,transparent 65%),repeating-linear-gradient(110deg,transparent 0 5px,#bca88705 6px 7px),#141914; }
  blockquote { margin: 0 0 10vh; max-width: 23ch; font-size: clamp(2rem,5vw,5rem); }
  figure { display: flex; flex-direction: row-reverse; gap: 9%; align-items: end; margin: 0; justify-content: space-between; }
  figure img { width: 44%; height: auto; }
  figcaption { max-width: 26rem; }
  h2 { margin: 0; font: italic 400 clamp(2rem,5vw,4rem)/1 Georgia,serif; }
  p { font-size: 1.1rem; line-height: 1.55; }
  @media (max-width: 600px) { figure { display: block; } figure img { width: 100%; margin-bottom: 1rem; } }
</style>
