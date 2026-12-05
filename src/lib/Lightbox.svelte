<script>
  import { tick } from 'svelte';
  let { items } = $props();
  let dialog;
  let index = $state(0);
  let opener;
  export async function show(selected, trigger) {
    index = selected;
    opener = trigger;
    await tick();
    dialog.showModal();
  }
  function step(delta) { index = (index + delta + items.length) % items.length; }
  function keydown(event) {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  }
</script>
<dialog bind:this={dialog} aria-label="Image viewer" onkeydown={keydown}
  onclose={() => opener?.focus({ preventScroll: true })}>
  {#if items[index]}
    <img src={items[index].img} alt={items[index].alt} />
    <div class="controls">
      <button onclick={() => dialog.close()}>Close</button>
      {#if items.length > 1}
        <button onclick={() => step(-1)}>Previous</button>
        <button onclick={() => step(1)}>Next</button>
      {/if}
    </div>
  {/if}
</dialog>
<style>
  dialog { background: #151815; color: #f8f3e9; border: 0; padding: .7rem; max-width: 96vw; max-height: 96svh; }
  dialog::backdrop { background: #0a100bed; }
  img { width: auto; height: auto; max-height: 80svh; max-width: 88vw; display: block; margin: auto; }
  .controls { display: flex; gap: .5rem; justify-content: center; margin-top: .6rem; }
  button { background: #29352d; color: inherit; border: 1px solid #fff3; padding: .6rem .9rem; cursor: pointer; }
</style>
