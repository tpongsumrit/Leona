<script>
  import Signature from './Signature.svelte';
</script>
<div class="opening" aria-hidden="true"><Signature /></div>
<style>
  .opening { position: fixed; inset: 0; z-index: 5; display: grid; place-items: center; background: #101310; color: #f7efdc; }
  .opening { pointer-events: none; animation: lift .7s cubic-bezier(.76,0,.24,1) 1.95s forwards; }
  .opening :global(path) { stroke-dasharray: 1; animation: write 1.7s both; }
  @keyframes write { 0% { stroke-dashoffset: 1; } 32% { stroke-dashoffset: .74; } 44% { stroke-dashoffset: .69; } 78% { stroke-dashoffset: .16; } 100% { stroke-dashoffset: 0; } }
  @keyframes lift { to { transform: translateY(-100%); visibility: hidden; } }
  @media (prefers-reduced-motion: reduce) { .opening { display: none; } }
  :global(body:has(:focus-visible)) .opening { display: none; }
</style>
