<script>
  let { data, children } = $props();
  let open = $state(false);
  const links = [['Home',''], ['Journal','journal'], ['Photos','photos']];
</script>
<header>
  <nav aria-label="Main">
    <a class="mark" href="/" aria-label="Studio home">S</a>
    <button aria-expanded={open} aria-controls="sections" onclick={() => open = !open}>Menu</button>
    <div id="sections" class:open>
      {#each links as [label, slug]}
        <a href={'/' + slug} aria-current={data.section === slug ? 'page' : undefined}
          onclick={() => open = false}>{label}</a>
      {/each}
    </div>
  </nav>
</header>
<main>{@render children()}</main>
<style>
  :global(*) { box-sizing: border-box; }
  :global(body) { margin: 0; background: #141914; color: #f6efde; font-family: Georgia, serif; }
  header { position: relative; z-index: 3; padding: 1rem; }
  nav, #sections { display: flex; gap: .35rem; justify-content: center; }
  nav { width: fit-content; margin: auto; position: relative; font: .92rem/1.3 system-ui, sans-serif; }
  nav a, button { border: 1px solid #ffffff28; background: #212821; border-radius: 2rem; color: inherit; padding: .65rem 1rem; text-decoration: none; font: inherit; }
  a:hover, a:focus-visible, a[aria-current] { background: #eee6d4; color: #162016; }
  .mark { font: italic 1rem Georgia, serif; }
  button { display: none; }
  @media (max-width: 580px) {
    nav { width: 100%; justify-content: space-between; }
    button { display: block; }
    #sections { display: none; position: absolute; right: 0; top: 110%; flex-direction: column; }
    #sections.open { display: flex; }
  }
</style>
