<script lang="ts">
  import type { ArtworkMotif } from '../../data/projects';

  let {
    motif,
    palette,
    imageUrl,
    imageStyle = 'cover',
    alt,
    fullBleed = false
  }: {
    motif?: ArtworkMotif;
    palette: [string, string, string];
    imageUrl?: string;
    imageStyle?: 'cover' | 'pixel-sprite';
    alt: string;
    fullBleed?: boolean;
  } = $props();

  const componentId = $props.id();
  const uid = `art-${componentId}`;
  const svgAspect = $derived(fullBleed ? 'xMidYMid slice' : 'xMidYMin slice');
</script>

<div
  class="artwork-stage"
  class:is-fullbleed={fullBleed}
  style:--art-dark={palette[0]}
>
  {#if imageUrl && imageStyle === 'pixel-sprite'}
    <svg class="sprite-backdrop" viewBox="0 0 542 760" preserveAspectRatio={svgAspect} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-sprite-bg`} cx="50%" cy="32%" r="72%">
          <stop offset="0%" stop-color={palette[1]} stop-opacity="0.88" />
          <stop offset="52%" stop-color={palette[0]} stop-opacity="0.98" />
          <stop offset="100%" stop-color="#06040b" />
        </radialGradient>
        <radialGradient id={`${uid}-sprite-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color={palette[2]} stop-opacity="0.85" />
          <stop offset="55%" stop-color={palette[1]} stop-opacity="0.32" />
          <stop offset="100%" stop-color={palette[0]} stop-opacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-sprite-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0a040e" stop-opacity="0.5" />
          <stop offset="60%" stop-color="#0a040e" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#0a040e" stop-opacity="0" />
        </radialGradient>
        <pattern id={`${uid}-pixel-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke={palette[2]} stroke-width="0.6" stroke-opacity="0.16" />
        </pattern>
      </defs>

      <rect width="542" height="760" fill={`url(#${uid}-sprite-bg)`} />
      <rect width="542" height="760" fill={`url(#${uid}-pixel-grid)`} />
      <circle cx="271" cy="235" r="190" fill={`url(#${uid}-sprite-aura)`} />
      <ellipse cx="271" cy="245" rx="115" ry="96" fill={`url(#${uid}-sprite-shadow)`} />
      <circle cx="271" cy="235" r="122" stroke={palette[2]} stroke-opacity="0.38" stroke-width="1.6" stroke-dasharray="6 6" />
      <circle cx="271" cy="235" r="168" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1.2" />
      <circle cx="271" cy="235" r="224" stroke={palette[2]} stroke-opacity="0.14" stroke-width="1" />
    </svg>
    <div class="sprite-wrap">
      <img src={imageUrl} {alt} class="sprite-img" loading="lazy" />
    </div>
  {:else if imageUrl}
    <img src={imageUrl} {alt} class="artwork-img" loading="lazy" />
  {:else}
    <svg class="artwork-svg" viewBox="0 0 542 760" preserveAspectRatio={svgAspect} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy={fullBleed ? '28%' : '20%'} r="74%">
          <stop offset="0%" stop-color={palette[1]} stop-opacity="0.92" />
          <stop offset="52%" stop-color={palette[0]} stop-opacity="0.98" />
          <stop offset="100%" stop-color="#05070c" />
        </radialGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color={palette[2]} stop-opacity="0.82" />
          <stop offset="58%" stop-color={palette[1]} stop-opacity="0.24" />
          <stop offset="100%" stop-color={palette[0]} stop-opacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-beam`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92" />
          <stop offset="50%" stop-color={palette[2]} stop-opacity="0.8" />
          <stop offset="100%" stop-color={palette[1]} stop-opacity="0.18" />
        </linearGradient>
      </defs>

      <rect width="542" height="760" fill={`url(#${uid}-bg)`} />

      <g opacity="0.12" stroke={palette[2]} stroke-width="0.75">
        {#each [68, 136, 204, 272, 340, 408, 476] as x}
          <line x1={x} y1="0" x2={x} y2="760" />
        {/each}
        {#each [76, 152, 228, 304, 380, 456, 532, 608, 684] as y}
          <line x1="0" y1={y} x2="542" y2={y} />
        {/each}
      </g>

      <circle cx="271" cy={fullBleed ? 210 : 154} r={fullBleed ? 175 : 155} fill={`url(#${uid}-glow)`} />

      {#if motif === 'fibonacci'}
        <path
          d="M 102 316 Q 104 128, 271 128 Q 416 128, 416 254 Q 416 336, 332 336 Q 272 336, 272 274"
          stroke={palette[2]}
          stroke-opacity="0.45"
          stroke-width="2"
          stroke-dasharray="6 5"
        />
        {#each [
          { x: 102, y: 126, rot: -16, label: '2', active: false },
          { x: 176, y: 102, rot: -6, label: '3', active: false },
          { x: 256, y: 96, rot: 4, label: '5', active: true },
          { x: 336, y: 112, rot: 14, label: '8', active: false }
        ] as card}
          <g transform={`translate(${card.x} ${card.y}) rotate(${card.rot})`}>
            <rect
              x="0"
              y="0"
              width="78"
              height="112"
              rx="10"
              fill={card.active ? '#16233d' : 'rgba(13, 19, 34, 0.9)'}
              stroke={card.active ? '#60a5fa' : 'rgba(148, 163, 184, 0.35)'}
              stroke-width={card.active ? '2.5' : '1.5'}
            />
            <text
              x="39"
              y="68"
              text-anchor="middle"
              fill={card.active ? '#f8fafc' : '#93c5fd'}
              font-family="Space Grotesk, system-ui, sans-serif"
              font-size="36"
              font-weight="700"
            >
              {card.label}
            </text>
          </g>
        {/each}
        <circle cx="271" cy="510" r="110" stroke={palette[2]} stroke-opacity="0.16" stroke-width="1.5" />
      {:else if motif === 'cscolors'}
        <g transform="rotate(-14 271 154)">
          <rect x="80" y="76" width="52" height="156" rx="8" fill="#38bdf8" opacity="0.88" />
          <rect x="146" y="69" width="52" height="170" rx="8" fill="#818cf8" opacity="0.9" />
          <rect x="212" y="62" width="52" height="184" rx="8" fill="#c084fc" opacity="0.92" />
          <rect x="278" y="69" width="52" height="170" rx="8" fill="#f43f5e" opacity="0.92" />
          <rect x="344" y="76" width="52" height="156" rx="8" fill="#f59e0b" opacity="0.92" />
          <rect x="410" y="82" width="52" height="144" rx="8" fill="#facc15" opacity="0.92" />
        </g>
        <rect x="110" y="458" width="322" height="16" rx="8" fill="rgba(255,255,255,0.14)" />
      {:else if motif === 'groovity'}
        <g transform="translate(0 -27)">
          <circle cx="206" cy="182" r="98" fill="#07130d" stroke={palette[2]} stroke-width="2.2" />
          <circle cx="206" cy="182" r="72" stroke="rgba(255,255,255,0.16)" stroke-width="1.2" />
          <circle cx="206" cy="182" r="48" stroke={palette[2]} stroke-opacity="0.4" stroke-width="1.2" />
          <circle cx="206" cy="182" r="24" fill={palette[2]} />
          <circle cx="206" cy="182" r="6" fill="#06140d" />
          <rect x="292" y="108" width="144" height="144" rx="14" fill="rgba(248, 250, 252, 0.94)" />
          <g fill="#0b1f14">
            <rect x="310" y="126" width="34" height="34" rx="4" fill="none" stroke="#0b1f14" stroke-width="5" />
            <rect x="320" y="136" width="14" height="14" rx="2" />
            <rect x="384" y="126" width="34" height="34" rx="4" fill="none" stroke="#0b1f14" stroke-width="5" />
            <rect x="394" y="136" width="14" height="14" rx="2" />
            <rect x="310" y="200" width="34" height="34" rx="4" fill="none" stroke="#0b1f14" stroke-width="5" />
            <rect x="320" y="210" width="14" height="14" rx="2" />
            <rect x="358" y="130" width="14" height="14" rx="2" />
            <rect x="356" y="158" width="20" height="14" rx="2" />
            <rect x="314" y="172" width="24" height="14" rx="2" />
            <rect x="354" y="184" width="26" height="16" rx="2" />
            <rect x="392" y="176" width="22" height="22" rx="3" />
            <rect x="362" y="212" width="16" height="16" rx="2" />
            <rect x="392" y="210" width="24" height="20" rx="2" />
          </g>
        </g>
        <g opacity="0.35" fill={palette[2]}>
          {#each [80, 120, 64, 148, 96, 132, 72, 114, 58, 138, 86, 102] as h, idx}
            <rect x={68 + idx * 36} y={530 - h / 2} width="14" height={h} rx="7" />
          {/each}
        </g>
      {:else if motif === 'holodeck'}
        <g transform="translate(271 160) scale(0.9)">
          <g transform="translate(-76 12) rotate(-14)">
            <rect x="-56" y="-82" width="112" height="164" rx="12" fill="rgba(20, 15, 6, 0.86)" stroke={palette[2]} stroke-opacity="0.55" stroke-width="2" />
            <rect x="-42" y="-62" width="84" height="54" rx="6" fill={palette[1]} fill-opacity="0.32" stroke={palette[2]} stroke-opacity="0.4" stroke-width="1.2" />
          </g>
          <g transform="translate(76 14) rotate(14)">
            <rect x="-56" y="-82" width="112" height="164" rx="12" fill="rgba(20, 15, 6, 0.86)" stroke={palette[2]} stroke-opacity="0.55" stroke-width="2" />
            <rect x="-42" y="-62" width="84" height="54" rx="6" fill={palette[1]} fill-opacity="0.32" stroke={palette[2]} stroke-opacity="0.4" stroke-width="1.2" />
          </g>
          <g transform="translate(0 -12)">
            <rect x="-62" y="-92" width="124" height="184" rx="14" fill="rgba(26, 20, 8, 0.94)" stroke={palette[2]} stroke-width="2.6" />
            <rect x="-46" y="-70" width="92" height="62" rx="7" fill={`url(#${uid}-beam)`} fill-opacity="0.32" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1.4" />
            <line x1="-44" y1="14" x2="28" y2="14" stroke={palette[2]} stroke-width="4" stroke-linecap="round" opacity="0.85" />
            <line x1="-44" y1="34" x2="44" y2="34" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.45" />
            <line x1="-44" y1="52" x2="18" y2="52" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.3" />
            <path d="M 0 -54 L 3.5 -43 L 14 -39.5 L 3.5 -36 L 0 -25 L -3.5 -36 L -14 -39.5 L -3.5 -43 Z" fill="#fef3c7" />
          </g>
        </g>
        <circle cx="271" cy="154" r="122" stroke={palette[2]} stroke-opacity="0.22" stroke-width="1.4" stroke-dasharray="5 7" />
      {:else if motif === 'widget'}
        <g transform="translate(0 -31)">
          <circle cx="271" cy="184" r="136" stroke={palette[2]} stroke-opacity="0.22" stroke-width="1.4" stroke-dasharray="5 6" />
          <rect x="155" y="76" width="232" height="218" rx="34" fill="rgba(11, 18, 30, 0.94)" stroke="rgba(255, 255, 255, 0.2)" stroke-width="2" />
          <text x="184" y="114" fill="#94a3b8" font-family="Space Grotesk, system-ui, sans-serif" font-size="18" font-weight="700" letter-spacing="0.06em">HOME</text>
          <circle cx="354" cy="108" r="5" fill="#4ade80" />

          <rect x="180" y="132" width="182" height="38" rx="10" fill="rgba(255, 255, 255, 0.06)" />
          <circle cx="202" cy="151" r="7" fill="#fb923c" />
          <rect x="220" y="146" width="66" height="8" rx="4" fill="rgba(255, 255, 255, 0.35)" />
          <text x="346" y="157" text-anchor="end" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700">21.4°</text>

          <rect x="180" y="180" width="182" height="38" rx="10" fill="rgba(255, 255, 255, 0.06)" />
          <circle cx="202" cy="199" r="7" fill="#38bdf8" />
          <rect x="220" y="194" width="54" height="8" rx="4" fill="rgba(255, 255, 255, 0.35)" />
          <text x="346" y="205" text-anchor="end" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700">48%</text>

          <rect x="180" y="228" width="182" height="38" rx="10" fill="rgba(251, 191, 36, 0.14)" stroke="rgba(251, 191, 36, 0.3)" stroke-width="1" />
          <circle cx="202" cy="247" r="7" fill={palette[2]} />
          <rect x="220" y="242" width="60" height="8" rx="4" fill="rgba(255, 255, 255, 0.48)" />
          <text x="346" y="253" text-anchor="end" fill="#fef08a" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700">3 on</text>
        </g>
      {:else if motif === 'planet'}
        {#each [[72,88,2],[146,56,1.5],[422,74,2.2],[474,154,1.6],[94,268,1.8],[448,266,2],[168,382,1.5],[382,412,1.8],[118,520,1.4]] as [sx, sy, sr]}
          <circle cx={sx} cy={sy} r={sr} fill="#ffffff" opacity="0.72" />
        {/each}
        <g transform="translate(0 -30)">
          <ellipse cx="271" cy="184" rx="184" ry="48" stroke={palette[2]} stroke-opacity="0.45" stroke-width="2" transform="rotate(-18 271 184)" />
          <circle cx="271" cy="184" r="88" fill={palette[1]} stroke={palette[2]} stroke-width="2.4" />
          <path d="M 192 160 Q 256 138, 346 168" stroke={palette[2]} stroke-opacity="0.65" stroke-width="4" stroke-linecap="round" />
          <path d="M 186 196 Q 268 218, 354 188" stroke="#a5b4fc" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round" />
          <path d="M 204 224 Q 272 242, 336 218" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2.2" stroke-linecap="round" />
          <path d="M 271 96 A 88 88 0 0 1 271 272 A 58 88 0 0 0 271 96 Z" fill="rgba(5, 7, 18, 0.62)" />
          <path d="M 96 241 A 184 48 -18 0 0 446 127" stroke="#ffffff" stroke-opacity="0.72" stroke-width="2.2" fill="none" />
          <circle cx="400" cy="120" r="16" fill="#1e1b4b" stroke={palette[2]} stroke-width="2" />
          <circle cx="395" cy="115" r="4.5" fill="#e0f2fe" opacity="0.75" />
        </g>
      {:else if motif === 'chest'}
        <g stroke={palette[2]} stroke-opacity="0.48" stroke-width="1.8" stroke-dasharray="5 5">
          <line x1="271" y1="143" x2="116" y2="114" />
          <line x1="271" y1="143" x2="426" y2="114" />
          <line x1="271" y1="143" x2="271" y2="244" />
        </g>
        {#each [[116, 114], [426, 114], [271, 244]] as [nx, ny]}
          <rect x={nx - 18} y={ny - 14} width="36" height="28" rx="5" fill="rgba(22, 28, 16, 0.92)" stroke={palette[2]} stroke-width="1.6" />
          <line x1={nx - 18} y1={ny - 3} x2={nx + 18} y2={ny - 3} stroke={palette[2]} stroke-opacity="0.7" stroke-width="1.5" />
        {/each}
        <rect x="212" y="96" width="118" height="94" rx="13" fill="#451a03" stroke={palette[2]} stroke-width="2.6" />
        <path d="M 212 128 H 330" stroke={palette[2]} stroke-width="3" />
        <rect x="260" y="119" width="22" height="20" rx="4" fill={palette[2]} />
        <circle cx="271" cy="129" r="3" fill="#451a03" />
      {:else}
        <circle cx="271" cy="154" r="102" stroke={palette[2]} stroke-opacity="0.24" stroke-width="1.6" stroke-dasharray="6 7" />
        <circle cx="271" cy="154" r="68" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.2" />
        <text
          x="271"
          y="192"
          text-anchor="middle"
          fill="#e2e8f0"
          fill-opacity="0.88"
          font-family="Space Grotesk, system-ui, sans-serif"
          font-size="112"
          font-weight="700"
        >
          ?
        </text>
      {/if}
    </svg>
  {/if}
</div>

<style>
  .artwork-stage {
    position: absolute;
    inset: 0;
    overflow: clip;
    background: var(--art-dark, #0b0e18);
  }

  .artwork-img,
  .artwork-svg {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 26%;
  }

  .is-fullbleed .artwork-img {
    object-position: center center;
  }

  .sprite-backdrop {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
  }

  .sprite-wrap {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  .sprite-img {
    display: block;
    width: 46%;
    height: auto;
    aspect-ratio: 1 / 1;
    object-fit: contain;
    image-rendering: pixelated;
  }

  .is-fullbleed .sprite-wrap {
    align-items: flex-start;
  }

  .is-fullbleed .sprite-img {
    width: 56%;
    margin-top: 16%;
  }
</style>
