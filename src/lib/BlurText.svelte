<script>
  import { onMount } from 'svelte';
  let { text } = $props();
  let host;
  let phase = $state('static');
  onMount(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    phase = 'waiting';
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { phase = 'shown'; observer.disconnect(); }
    });
    observer.observe(host);
    return () => observer.disconnect();
  });
</script>
<span bind:this={host} class={phase} aria-label={text}>
  {#each text.split(' ') as word, i}<span class="word" aria-hidden="true" style:--delay={i * 45 + 'ms'}>{word}</span>{' '}{/each}
</span>
<style>
  .word { display: inline-block; }
  @media (prefers-reduced-motion: no-preference) {
    .waiting .word { opacity: 0; }
    .shown .word { animation: focus .45s ease-out var(--delay) both; }
    @keyframes focus { from { opacity: 0; filter: blur(5px); transform: translateY(.15em); } }
  }
</style>
