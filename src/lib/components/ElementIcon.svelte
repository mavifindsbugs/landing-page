<script module lang="ts">
  import type { CardElement } from '../../data/projects';

  const orbColors: Record<CardElement, { bg1: string; bg2: string; ring: string }> = {
    fire: { bg1: '#ff7b47', bg2: '#b91c1c', ring: '#fed7aa' },
    water: { bg1: '#38bdf8', bg2: '#0369a1', ring: '#bae6fd' },
    electric: { bg1: '#fde047', bg2: '#ca8a04', ring: '#fef9c3' },
    psychic: { bg1: '#d8b4fe', bg2: '#6b21a8', ring: '#f3e8ff' },
    grass: { bg1: '#4ade80', bg2: '#15803d', ring: '#dcfce7' },
    metal: { bg1: '#cbd5e1', bg2: '#475569', ring: '#f1f5f9' }
  };
</script>

<script lang="ts">
  let {
    element,
    size = '1em'
  }: {
    element: CardElement;
    size?: string;
  } = $props();

  const colors = $derived(orbColors[element]);
  const componentId = $props.id();
  const gradId = `orb-${componentId}`;
</script>

<span class="energy-orb" style:width={size} style:height={size} aria-hidden="true">
  <svg viewBox="0 0 32 32" fill="none">
    <defs>
      <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color={colors.ring} />
        <stop offset="42%" stop-color={colors.bg1} />
        <stop offset="100%" stop-color={colors.bg2} />
      </radialGradient>
    </defs>

    <circle cx="16" cy="16" r="15" fill={`url(#${gradId})`} stroke="rgba(0,0,0,0.45)" stroke-width="1.5" />
    <ellipse cx="12" cy="8.5" rx="6" ry="2.8" fill="rgba(255,255,255,0.34)" transform="rotate(-20 12 8.5)" />

    {#if element === 'fire'}
      <path
        d="M16.8 7.5c.3 3.4-2.8 4.8-2.4 7.7.2 1.3 1.3 2.1 2.2 1.6.9-.5 1.1-2 .9-3.4 2.7 1.8 4.4 4.7 3.7 7.9-.6 2.8-3 4.8-5.7 4.7-3-.1-5.5-2.6-5.3-6 .2-3.8 3.2-6.8 4.4-10.2.3-.9.4-1.7.3-2.3h1.9Z"
        fill="#1e0a05"
      />
    {:else if element === 'water'}
      <path
        d="M16 6.8c2.6 4.1 6 7.8 6 11.7a6 6 0 1 1-12 0c0-3.9 3.4-7.6 6-11.7Zm-2.2 11.8c0 1.8 1.2 3 2.8 3.2-.9-.9-1.2-2.2-.8-3.8-.8.2-1.5.4-2 .6Z"
        fill="#051c2e"
      />
    {:else if element === 'electric'}
      <path d="M18.2 6.5 10.6 17h5.2l-2 8.5 7.6-10.5h-5.2l2-8.5Z" fill="#1f1400" />
    {:else if element === 'psychic'}
      <path
        d="M16 9.2c-4.7 0-8.4 3.1-9.6 6.8 1.2 3.7 4.9 6.8 9.6 6.8s8.4-3.1 9.6-6.8c-1.2-3.7-4.9-6.8-9.6-6.8Zm0 10.1a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6Z"
        fill="#1e0633"
      />
      <circle cx="16" cy="16" r="1.5" fill="#f3e8ff" />
    {:else if element === 'grass'}
      <path
        d="M22.8 8.2c-5.8.2-10.6 3.3-12.5 8.5-.7 2-.5 4.2.5 5.9 1.7.7 4 .7 6-.1 5-2 7.5-7 6-14.3Zm-9.9 12.2c2.1-2.5 4.7-4.9 7.8-7.1-2.6 2.8-5 5.4-7.8 7.1Z"
        fill="#052611"
      />
    {:else}
      <path
        d="m16 7.4 7.4 4.3v8.6L16 24.6l-7.4-4.3v-8.6L16 7.4Zm0 3.7-4.2 2.4v4.9l4.2 2.4 4.2-2.4v-4.9L16 11.1Z"
        fill="#0f172a"
      />
    {/if}
  </svg>
</span>

<style>
  .energy-orb {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
  }

  .energy-orb svg {
    display: block;
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.45));
  }
</style>
