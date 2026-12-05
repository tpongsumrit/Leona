<script>
  let paused = $state(false);
  const columns = [
    ['orchard', 'tide', 'chalk'], ['dusk', 'solstice', 'clay'], ['lichen', 'ochre', 'lagoon'],
    ['chalk', 'clay', 'orchard'], ['lagoon', 'lichen', 'dusk'], ['solstice', 'ochre', 'tide']
  ];
</script>

<svelte:head><title>Photos — Field Studio</title></svelte:head>

<section class="gallery" aria-labelledby="photos-title" class:paused>
  <div class="plane">
    {#each columns as column, index}
      <div class="track" style:--delay={(-index * 7 - 5) + 's'}>
        {#each [0, 1] as copy}
          <div class="strip" aria-hidden={copy === 1}>
            {#each column as photo}
              <img src={'/art/' + photo} alt={copy ? '' : photo.replaceAll('-', ' ')}
                width="540" height="660" decoding="async" />
            {/each}
          </div>
        {/each}
      </div>
    {/each}
  </div>
  <footer>
    <h1 id="photos-title">Photos</h1>
    <button type="button" onclick={() => paused = !paused}>{paused ? 'Resume motion' : 'Pause motion'}</button>
  </footer>
</section>

<style>
  :global(body:has(.gallery) header) { position: absolute; inset: 0 0 auto; z-index: 2; }
  .gallery { height: 100svh; position: relative; isolation: isolate; overflow: hidden; background: #151913; }
  .plane {
    position: absolute; top: 50%; left: 50%; width: max(145vw, 76rem); height: 165%;
    display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); align-items: start; gap: .65rem;
    transform: translate(-50%, -50%) perspective(1800px) rotateX(19deg) rotateY(-8deg) rotateZ(-13deg);
  }
  .track { animation: drift 50s linear var(--delay) infinite; }
  .track:nth-child(even) { animation-direction: reverse; }
  .strip { display: grid; gap: .65rem; padding-bottom: .65rem; }
  .strip img { display: block; width: 100%; height: max(57svh, 18rem); object-fit: cover; }
  .paused .track { animation-play-state: paused; }
  @keyframes drift { to { transform: translateY(-50%); } }
  .gallery::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, #0a0c0b99, transparent 20%, transparent 65%, #0a0c0bf2); }
  footer { position: absolute; z-index: 1; bottom: 4svh; inset-inline: 5vw; display: flex; justify-content: space-between; align-items: end; color: #f7f2e8; }
  h1 { margin: 0; font: italic 400 clamp(3.25rem, 8vw, 7rem)/1 Baskerville, Georgia, serif; letter-spacing: -.055em; }
  button { padding: .8rem 1rem; border-radius: 2rem; border: 1px solid #ffffff60; background: #131712df; color: inherit; font: inherit; cursor: pointer; }
  @media (prefers-reduced-motion: reduce) {
    .track { animation: none; }
    button { display: none; }
    .track:nth-child(even) { transform: translateY(-12svh); }
  }
</style>
