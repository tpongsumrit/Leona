<script>
  import Signature from './Signature.svelte';
</script>
<div class="opening" aria-hidden="true"><Signature /></div>
<style>
  .opening {
    position: fixed;
    inset: 0;
    z-index: 5;
    isolation: isolate;
    display: grid;
    place-items: center;
    overflow: hidden;
    color: #fff;
    background: radial-gradient(ellipse at 46% 48%, #303030, #181818 47%, #080808 88%);
  }
  .opening::before, .opening::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .opening::before {
    background: linear-gradient(118deg, transparent 18%, rgb(255 255 255 / .055) 33%, transparent 49%),
      radial-gradient(ellipse at 62% 68%, rgb(0 0 0 / .5), transparent 44%);
  }
  .opening::after {
    background: radial-gradient(ellipse at center, transparent 23%, rgb(0 0 0 / .6) 100%);
  }
  .opening :global(svg) {
    position: relative;
    z-index: 1;
    display: block;
    width: min(74vw, 31rem);
    height: auto;
    overflow: visible;
    filter: drop-shadow(0 0 2px rgb(255 255 255 / .7))
      drop-shadow(0 0 10px rgb(255 255 255 / .39))
      drop-shadow(0 4px 22px rgb(255 255 255 / .17));
  }
  .opening { pointer-events: none; animation: lift .7s cubic-bezier(.76,0,.24,1) 1.95s forwards; }
  .opening :global(path) { stroke-dasharray: 1; animation: write 1.7s both; }
  @keyframes write { 0% { stroke-dashoffset: 1; } 32% { stroke-dashoffset: .74; } 44% { stroke-dashoffset: .69; } 78% { stroke-dashoffset: .16; } 100% { stroke-dashoffset: 0; } }
  @keyframes lift { to { transform: translateY(-100%); visibility: hidden; } }
  @media (prefers-reduced-motion: reduce) { .opening { display: none; } }
  :global(body:has(:focus-visible)) .opening { display: none; }
</style>
