<script module lang="ts">
  import { MediaQuery } from 'svelte/reactivity';
  import type { HoverTiltProps } from 'hover-tilt';
  import type { CardElement, CardRarity } from '../../data/projects';

  const isTouchOnly = new MediaQuery('(hover: none) and (pointer: coarse)');

  function clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
  }

  const FRAMES = {
    silver:
      'linear-gradient(145deg, #e5e9f0 0%, #aeb7c4 32%, #f1f5f9 55%, #8f9aa9 82%, #dce2ec 100%)',
    radiant:
      'linear-gradient(135deg, #f8fafc 0%, #94a3b8 24%, #e2e8f0 48%, #64748b 74%, #f1f5f9 100%)',
    chrome:
      'linear-gradient(140deg, #e2e8f0 0%, #64748b 34%, #f8fafc 58%, #475569 84%, #cbd5e1 100%)',
    vmax:
      'linear-gradient(140deg, #475569 0%, #1e293b 32%, #94a3b8 52%, #0f172a 78%, #64748b 100%)',
    rainbow:
      'linear-gradient(135deg, #fce7f3 0%, #dbeafe 28%, #dcfce7 52%, #fef3c7 76%, #f3e8ff 100%)',
    gold:
      'linear-gradient(145deg, #fff3b0 0%, #cfa029 34%, #fef08a 56%, #946b0c 84%, #f5d061 100%)'
  } as const;

  const elementThemes: Record<CardElement, { surface: string; accentInk: string }> = {
    fire: {
      surface:
        'radial-gradient(circle at 24% 22%, rgba(255, 224, 178, 0.34), transparent 52%), radial-gradient(circle at 80% 78%, rgba(153, 27, 27, 0.25), transparent 55%), linear-gradient(160deg, #f2885c 0%, #de5b33 52%, #c44123 100%)',
      accentInk: '#7c2d12'
    },
    water: {
      surface:
        'radial-gradient(circle at 20% 24%, rgba(224, 242, 254, 0.38), transparent 52%), radial-gradient(circle at 82% 76%, rgba(12, 74, 110, 0.22), transparent 55%), linear-gradient(160deg, #79c8f5 0%, #4ca8e6 52%, #2f89cc 100%)',
      accentInk: '#0c4a6e'
    },
    electric: {
      surface:
        'radial-gradient(circle at 22% 20%, rgba(254, 249, 195, 0.48), transparent 52%), radial-gradient(circle at 80% 78%, rgba(180, 83, 9, 0.18), transparent 55%), linear-gradient(160deg, #fae06b 0%, #f0c42a 52%, #dca614 100%)',
      accentInk: '#713f12'
    },
    psychic: {
      surface:
        'radial-gradient(circle at 24% 22%, rgba(243, 232, 255, 0.34), transparent 52%), radial-gradient(circle at 82% 76%, rgba(88, 28, 135, 0.24), transparent 55%), linear-gradient(160deg, #c996e8 0%, #a86cd4 52%, #8b4cb8 100%)',
      accentInk: '#4c1d95'
    },
    grass: {
      surface:
        'radial-gradient(circle at 24% 22%, rgba(220, 252, 231, 0.36), transparent 52%), radial-gradient(circle at 80% 78%, rgba(20, 83, 45, 0.22), transparent 55%), linear-gradient(160deg, #80d484 0%, #54b560 52%, #3c9449 100%)',
      accentInk: '#14532d'
    },
    metal: {
      surface:
        'radial-gradient(circle at 24% 22%, rgba(255, 255, 255, 0.38), transparent 52%), radial-gradient(circle at 80% 78%, rgba(51, 65, 85, 0.2), transparent 55%), linear-gradient(160deg, #cdd5df 0%, #aeb9c7 52%, #929fae 100%)',
      accentInk: '#1e293b'
    }
  };

  type RarityTiltConfig = Pick<
    HoverTiltProps,
    | 'glareIntensity'
    | 'glareHue'
    | 'blendMode'
    | 'glareMask'
    | 'glareMaskMode'
    | 'springOptions'
  > & {
    tilt: number;
    scale: number;
    glareMaskSize?: string;
  };

  const ETCHED_MASK = {
    glareMask: 'url(/masks/etched-lines-mask.svg)',
    glareMaskMode: 'alpha',
    glareMaskSize: '48px 48px'
  } as const;

  const glareConfigByRarity: Record<CardRarity, RarityTiltConfig> = {
    basic: {
      glareIntensity: 0.28,
      glareHue: 210,
      blendMode: 'soft-light',
      springOptions: { stiffness: 0.34, damping: 0.9 },
      tilt: 0.78,
      scale: 1.02
    },
    holo: {
      glareIntensity: 0.6,
      glareHue: 215,
      blendMode: 'overlay',
      springOptions: { stiffness: 0.32, damping: 0.88 },
      tilt: 1.1,
      scale: 1.032
    },
    reverse: {
      glareIntensity: 0.62,
      glareHue: 210,
      blendMode: 'overlay',
      springOptions: { stiffness: 0.32, damping: 0.88 },
      tilt: 1.1,
      scale: 1.032
    },
    cosmos: {
      glareIntensity: 0.65,
      glareHue: 270,
      blendMode: 'overlay',
      springOptions: { stiffness: 0.3, damping: 0.86 },
      tilt: 1.15,
      scale: 1.035
    },
    radiant: {
      glareIntensity: 0.72,
      glareHue: 185,
      blendMode: 'overlay',
      glareMask: 'url(/masks/radiant-grid.svg)',
      glareMaskMode: 'alpha',
      glareMaskSize: '28px 28px',
      springOptions: { stiffness: 0.3, damping: 0.86 },
      tilt: 1.2,
      scale: 1.038
    },
    fullart: {
      glareIntensity: 0.68,
      glareHue: 230,
      blendMode: 'overlay',
      ...ETCHED_MASK,
      springOptions: { stiffness: 0.3, damping: 0.88 },
      tilt: 1.15,
      scale: 1.035
    },
    vmax: {
      glareIntensity: 0.78,
      glareHue: 335,
      blendMode: 'overlay',
      ...ETCHED_MASK,
      springOptions: { stiffness: 0.3, damping: 0.86 },
      tilt: 1.25,
      scale: 1.042
    },
    rainbow: {
      glareIntensity: 0.74,
      glareHue: 295,
      blendMode: 'overlay',
      ...ETCHED_MASK,
      springOptions: { stiffness: 0.3, damping: 0.86 },
      tilt: 1.2,
      scale: 1.038
    },
    gold: {
      glareIntensity: 0.78,
      glareHue: 48,
      blendMode: 'overlay',
      ...ETCHED_MASK,
      springOptions: { stiffness: 0.3, damping: 0.88 },
      tilt: 1.2,
      scale: 1.038
    }
  };

  const frameByRarity: Record<CardRarity, string> = {
    basic: FRAMES.silver,
    holo: FRAMES.silver,
    reverse: FRAMES.silver,
    cosmos: FRAMES.silver,
    radiant: FRAMES.radiant,
    fullart: FRAMES.chrome,
    vmax: FRAMES.vmax,
    rainbow: FRAMES.rainbow,
    gold: FRAMES.gold
  };
</script>

<script lang="ts">
  import { Spring, prefersReducedMotion } from 'svelte/motion';
  import { HoverTilt } from 'hover-tilt';
  import { ELEMENT_META, RARITY_META, type ProjectCard } from '../../data/projects';
  import '../holo/holo-effects.css';
  import { subscribeScrollShimmer } from '../scroll-shimmer';
  import CardArtwork from './CardArtwork.svelte';
  import ElementIcon from './ElementIcon.svelte';

  let {
    project,
    rarityOverride,
    size = 'grid',
    scrollShimmer = true
  }: {
    project: ProjectCard;
    rarityOverride?: CardRarity;
    size?: 'grid' | 'inspect';
    scrollShimmer?: boolean;
  } = $props();

  let hostEl: HTMLDivElement | undefined = $state();

  $effect(() => {
    const el = hostEl;
    if (size !== 'grid' || !scrollShimmer || !isTouchOnly.current || prefersReducedMotion.current || !el) {
      return;
    }

    let isVisible = true;
    let pending: { x: number; y: number; op: number; rx: number; ry: number } | null = null;
    let lastX = -1;
    let lastY = -1;
    let lastOp = -1;
    let lastRx = 999;
    let lastRy = 999;

    const resetVars = () => {
      if (lastOp === 0 && lastX === 0.5 && lastY === 0.5 && lastRx === 0 && lastRy === 0) return;
      lastX = 0.5;
      lastY = 0.5;
      lastOp = 0;
      lastRx = 0;
      lastRy = 0;
      el.style.setProperty('--scroll-x', '0.5');
      el.style.setProperty('--scroll-y', '0.5');
      el.style.setProperty('--scroll-op', '0');
      el.style.setProperty('--scroll-rx', '0deg');
      el.style.setProperty('--scroll-ry', '0deg');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isVisible = visible;
        if (!visible) {
          pending = null;
          resetVars();
        }
      },
      { rootMargin: '80px 0px' }
    );
    observer.observe(el);

    const unsubscribe = subscribeScrollShimmer({
      read: () => {
        if (!isVisible) {
          pending = null;
          return;
        }
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        if (rect.bottom < -40 || rect.top > vh + 40) {
          pending = null;
          return;
        }
        const progress = clamp((rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.65), -1, 1);
        pending = {
          y: 0.5 + progress * 0.4,
          x: 0.5 + Math.sin(progress * Math.PI * 0.85) * 0.28,
          op: clamp(1 - Math.abs(progress) * 0.42, 0.35, 0.92),
          rx: -progress * 7,
          ry: Math.sin(progress * Math.PI * 0.85) * 5
        };
      },
      write: () => {
        if (!pending) {
          resetVars();
          return;
        }
        const { x, y, op, rx, ry } = pending;
        if (
          Math.abs(x - lastX) < 0.004 &&
          Math.abs(y - lastY) < 0.004 &&
          Math.abs(op - lastOp) < 0.015 &&
          Math.abs(rx - lastRx) < 0.06 &&
          Math.abs(ry - lastRy) < 0.06
        ) {
          return;
        }
        lastX = x;
        lastY = y;
        lastOp = op;
        lastRx = rx;
        lastRy = ry;
        el.style.setProperty('--scroll-x', x.toFixed(4));
        el.style.setProperty('--scroll-y', y.toFixed(4));
        el.style.setProperty('--scroll-op', op.toFixed(3));
        el.style.setProperty('--scroll-rx', `${rx.toFixed(2)}deg`);
        el.style.setProperty('--scroll-ry', `${ry.toFixed(2)}deg`);
      }
    });

    return () => {
      observer.disconnect();
      unsubscribe();
      el.style.removeProperty('--scroll-x');
      el.style.removeProperty('--scroll-y');
      el.style.removeProperty('--scroll-op');
      el.style.removeProperty('--scroll-rx');
      el.style.removeProperty('--scroll-ry');
    };
  });

  const touchPos = new Spring({ x: 0.5, y: 0.5 }, { stiffness: 0.28, damping: 0.82 });
  const touchOpacity = new Spring(0, { stiffness: 0.28, damping: 0.86 });

  let activePointerId: number | null = null;
  let hostRect: DOMRect | null = null;

  function normalizedPos(event: PointerEvent, rect: DOMRect): { x: number; y: number } {
    const x = clamp((event.clientX - rect.left) / Math.max(1, rect.width), 0.02, 0.98);
    const y = clamp((event.clientY - rect.top) / Math.max(1, rect.height), 0.02, 0.98);
    return { x, y };
  }

  function handleTouchDown(event: PointerEvent & { currentTarget: HTMLDivElement }) {
    if (size !== 'inspect' || event.pointerType !== 'touch' || prefersReducedMotion.current) {
      return;
    }
    activePointerId = event.pointerId;
    hostRect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    touchPos.set(normalizedPos(event, hostRect));
    touchOpacity.set(1);
  }

  function handleTouchMove(event: PointerEvent) {
    if (size !== 'inspect' || event.pointerType !== 'touch' || event.pointerId !== activePointerId || !hostRect) {
      return;
    }
    touchPos.set(normalizedPos(event, hostRect));
  }

  function handleTouchEnd(event: PointerEvent) {
    if (event.pointerId !== activePointerId) {
      return;
    }
    activePointerId = null;
    hostRect = null;
    touchPos.set({ x: 0.5, y: 0.5 });
    touchOpacity.set(0);
  }

  const activeRarity = $derived(rarityOverride ?? project.rarity);
  const rarityInfo = $derived(RARITY_META[activeRarity]);
  const layout = $derived(rarityInfo.layout);
  const elementInfo = $derived(ELEMENT_META[project.element]);
  const isTouchTiltActive = $derived(touchOpacity.current >= 0.008);
  const pointerTiltEnabled = $derived(!prefersReducedMotion.current && !isTouchOnly.current);

  const theme = $derived(elementThemes[project.element]);
  const glare = $derived(glareConfigByRarity[activeRarity]);
  const frameGradient = $derived(frameByRarity[activeRarity]);
  const activeTiltFactor = $derived(size === 'inspect' ? glare.tilt * 0.85 : glare.tilt);
  const hoverTiltStyle = $derived.by(() => {
    const parts: string[] = [];
    if (glare.glareMaskSize) {
      parts.push(`--holo-glare-mask-size: ${glare.glareMaskSize};`);
    }
    if (isTouchTiltActive) {
      const { x, y } = touchPos.current;
      const opacity = touchOpacity.current;
      const rotMax = 10 * activeTiltFactor * opacity;
      const scaleTarget = size === 'inspect' ? 1 + (glare.scale - 1) * 0.45 : glare.scale;
      const scaleVal = 1 + (scaleTarget - 1) * opacity;
      parts.push(
        `--hover-tilt-x: ${x.toFixed(4)};`,
        `--hover-tilt-y: ${y.toFixed(4)};`,
        `--hover-tilt-opacity: ${opacity.toFixed(4)};`,
        `--hover-tilt-scale: ${scaleVal.toFixed(4)};`,
        `--hover-tilt-rotation-x: ${rotMax.toFixed(2)}deg;`,
        `--hover-tilt-rotation-y: ${rotMax.toFixed(2)}deg;`
      );
    } else if (isTouchOnly.current) {
      parts.push(`--hover-tilt-opacity: 0;`, `--hover-tilt-x: 0.5;`, `--hover-tilt-y: 0.5;`);
    }
    return parts.join(' ');
  });
  const hasArtFoil = $derived(
    activeRarity === 'holo' || activeRarity === 'cosmos' || activeRarity === 'radiant'
  );
  const hasFullCardFoil = $derived(
    activeRarity === 'radiant' ||
      activeRarity === 'fullart' ||
      activeRarity === 'vmax' ||
      activeRarity === 'rainbow' ||
      activeRarity === 'gold'
  );
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  bind:this={hostEl}
  class="holo-touch-host"
  onpointerdown={handleTouchDown}
  onpointermove={handleTouchMove}
  onpointerup={handleTouchEnd}
  onpointercancel={handleTouchEnd}
>
  <HoverTilt
    class={`holo-tilt-frame is-${size}-card ${isTouchTiltActive ? 'is-touch-active' : ''}`}
    style={hoverTiltStyle}
    tiltFactor={pointerTiltEnabled ? activeTiltFactor : 0}
    scaleFactor={pointerTiltEnabled
      ? size === 'inspect'
        ? 1 + (glare.scale - 1) * 0.45
        : glare.scale
      : 1}
    shadow={pointerTiltEnabled || isTouchTiltActive}
    shadowBlur={size === 'inspect' ? 20 : 15}
    glareIntensity={glare.glareIntensity}
    glareHue={glare.glareHue}
    blendMode={glare.blendMode}
    glareMask={glare.glareMask}
    glareMaskMode={glare.glareMaskMode}
    springOptions={glare.springOptions}
    exitDelay={40}
  >
  <div class="holo-card-scope">
    <article
      class="holo-card"
      data-rarity={activeRarity}
      data-layout={layout}
      data-element={project.element}
      style:--card-frame={frameGradient}
      style:--card-surface={theme.surface}
      style:--card-accent-ink={theme.accentInk}
    >
      <div class="card__body">
        {#if layout === 'fullart'}
          <div class="card__fullbleed-art" aria-hidden="true">
            <CardArtwork
              motif={project.artwork.motif}
              palette={project.artwork.palette}
              imageUrl={project.artwork.imageUrl}
              imageStyle={project.artwork.imageStyle}
              alt=""
              fullBleed={true}
            />
          </div>
          <div class="card__scrim" aria-hidden="true"></div>
        {/if}

        {#if activeRarity === 'reverse'}
          <div class="body__shine" aria-hidden="true"></div>
        {/if}

        <header class="card__header">
          <div class="card__title-group">
            <span class="card__stage">{project.stage}</span>
            <h3 class="card__name">{project.name}</h3>
          </div>

          <div class="card__metric-group">
            <div class="card__hp">
              <span class="card__hp-label">{project.hpLabel}</span>
              <span class="card__hp-value">{project.hp}</span>
            </div>
            <ElementIcon element={project.element} size="7.2cqi" />
          </div>
        </header>

        {#if layout !== 'fullart'}
          <div class="card__art-frame">
            <CardArtwork
              motif={project.artwork.motif}
              palette={project.artwork.palette}
              imageUrl={project.artwork.imageUrl}
              imageStyle={project.artwork.imageStyle}
              alt={`${project.name} artwork`}
            />
            {#if hasArtFoil}
              <div class="art__shine" aria-hidden="true"></div>
              <div class="art__foil" aria-hidden="true"></div>
            {/if}
          </div>

          <div class="card__spec-strip">
            <span>NO. {project.setNumber.split('/')[0]}</span>
            <span>•</span>
            <span>{elementInfo.category.toUpperCase()}</span>
            <span>•</span>
            <span>{project.year}</span>
          </div>
        {:else}
          <div class="card__art-spacer" aria-hidden="true"></div>
        {/if}

        <section class="card__ability">
          <div class="card__ability-head">
            <span class="card__ability-badge">{project.ability.badge}</span>
            <span class="card__ability-name">{project.ability.name}</span>
          </div>
          <p class="card__ability-desc">{project.ability.description}</p>
        </section>

        <section class="card__move">
          <div class="card__move-head">
            <div class="card__move-cost" aria-label={`Complexity ${project.move.cost}`}>
              {#each Array.from({ length: project.move.cost }) as _}
                <ElementIcon element={project.element} size="4.6cqi" />
              {/each}
            </div>
            <span class="card__move-name">{project.move.name}</span>
            <span class="card__move-power">{project.move.power}</span>
          </div>
          <p class="card__move-desc">{project.move.description}</p>
        </section>

        <footer class="card__footer">
          <div class="card__stack">
            {#each project.stack.slice(0, 4) as tech}
              <span class="card__tech-pill">{tech}</span>
            {/each}
          </div>

          <p class="card__flavor">{project.flavorText}</p>

          <div class="card__meta-row">
            <span class="card__role">{project.role}</span>
            <span class="card__collector">
              <span>{project.setNumber}</span>
              {#if rarityInfo.stars > 0}
                <span class="card__rarity-stars" aria-hidden="true">
                  {'★'.repeat(rarityInfo.stars)}
                </span>
              {/if}
              <span class="card__rarity-tag">{rarityInfo.badge}</span>
            </span>
          </div>
        </footer>
      </div>

      {#if hasFullCardFoil}
        <div class="card__shine" aria-hidden="true"></div>
        <div class="card__foil" aria-hidden="true"></div>
      {/if}
      <div class="card__rim" aria-hidden="true"></div>
    </article>
  </div>
  </HoverTilt>
</div>

<style>
  .holo-touch-host {
    display: block;
    width: 100%;
    border-radius: 4.55% / 3.5%;
  }

  .holo-card-scope {
    container: card / inline-size;
    width: 100%;
    border-radius: 4.55% / 3.5%;
  }

  .holo-card {
    position: relative;
    aspect-ratio: 63 / 88;
    width: 100%;
    border-radius: 4.55% / 3.5%;
    overflow: clip;
    isolation: isolate;
    background: var(--card-frame);
    color: #111318;
    text-align: left;
    line-height: 1.2;
    user-select: none;
    box-shadow:
      inset 0 0 0 0.25cqi rgba(255, 255, 255, 0.16),
      0 14px 32px rgba(0, 0, 0, 0.52);
  }

  .card__body {
    position: absolute;
    inset: 3.8cqi;
    z-index: 1;
    display: flex;
    flex-direction: column;
    padding: 2cqi 3cqi 2cqi;
    border-radius: 2.8% / 2.1%;
    overflow: clip;
    background: var(--card-surface);
    box-shadow:
      inset 0 0 0 0.3cqi rgba(255, 255, 255, 0.35),
      inset 0 0 0 0.7cqi rgba(17, 19, 24, 0.14);
  }

  .card__header,
  .card__spec-strip,
  .card__ability,
  .card__move,
  .card__footer {
    position: relative;
    z-index: 2;
  }

  .card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.8cqi;
    height: 6cqi;
    margin-bottom: 1cqi;
  }

  .card__title-group {
    display: flex;
    align-items: center;
    gap: 1.6cqi;
    min-width: 0;
  }

  .card__stage {
    flex-shrink: 0;
    padding: 0.45cqi 1.45cqi;
    border-radius: 999px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.8), rgba(226, 232, 240, 0.64));
    border: 0.25cqi solid rgba(17, 19, 24, 0.26);
    box-shadow: 0 0.25cqi 0.5cqi rgba(0, 0, 0, 0.12);
    font-family: 'JetBrains Mono', monospace;
    font-size: 2.15cqi;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #181c26;
    line-height: 1.2;
  }

  .card__name {
    margin: 0;
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-size: 4.55cqi;
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1;
    color: #111318;
    text-shadow: 0 0.25cqi 0 rgba(255, 255, 255, 0.32);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .card__metric-group {
    display: flex;
    align-items: center;
    gap: 1.3cqi;
    flex-shrink: 0;
  }

  .card__hp {
    display: flex;
    align-items: baseline;
    gap: 0.6cqi;
  }

  .card__hp-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 2cqi;
    font-weight: 700;
    color: var(--card-accent-ink);
    letter-spacing: 0.03em;
  }

  .card__hp-value {
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-size: 4.8cqi;
    font-weight: 700;
    line-height: 1;
    color: #111318;
    text-shadow: 0 0.25cqi 0 rgba(255, 255, 255, 0.3);
  }

  .card__art-frame {
    position: relative;
    z-index: 3;
    flex-shrink: 0;
    min-height: 0;
    width: 100%;
    aspect-ratio: 542 / 308;
    border-radius: 2.4% / 3.8%;
    overflow: clip;
    background: #090c16;
    border: 0.65cqi solid #d8dee9;
    box-shadow:
      0 0.8cqi 1.8cqi rgba(0, 0, 0, 0.3),
      inset 0 0 0 0.25cqi rgba(17, 19, 24, 0.45);
  }

  .card__spec-strip {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5cqi;
    margin-top: 1cqi;
    padding: 0.4cqi 1.8cqi;
    border-radius: 0.9cqi;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.62), rgba(226, 232, 240, 0.46));
    border: 0.22cqi solid rgba(17, 19, 24, 0.2);
    font-family: 'JetBrains Mono', monospace;
    font-size: 2cqi;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #1e2330;
  }

  .card__ability {
    margin-top: 1.2cqi;
    padding: 1.2cqi 1.7cqi;
    border-radius: 1.4cqi;
    background: rgba(255, 255, 255, 0.36);
    border: 0.2cqi solid rgba(255, 255, 255, 0.48);
    box-shadow: 0 0.35cqi 1cqi rgba(0, 0, 0, 0.08);
  }

  .card__ability-head {
    display: flex;
    align-items: center;
    gap: 1.4cqi;
    margin-bottom: 0.45cqi;
  }

  .card__ability-badge {
    padding: 0.32cqi 1.15cqi;
    border-radius: 0.75cqi;
    background: #14171f;
    color: #f8fafc;
    font-family: 'JetBrains Mono', monospace;
    font-size: 2.05cqi;
    font-weight: 700;
    letter-spacing: 0.05em;
  }

  .card__ability-name {
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-size: 3.4cqi;
    font-weight: 700;
    color: #111318;
  }

  .card__ability-desc {
    margin: 0;
    font-size: 2.45cqi;
    line-height: 1.24;
    font-weight: 500;
    color: #111318;
  }

  .card__move {
    margin-top: 1.1cqi;
    padding: 1.1cqi 0.4cqi 0.7cqi;
    border-top: 0.25cqi solid rgba(17, 19, 24, 0.18);
  }

  .card__move-head {
    display: flex;
    align-items: center;
    gap: 1.5cqi;
    margin-bottom: 0.55cqi;
  }

  .card__move-cost {
    display: inline-flex;
    align-items: center;
    gap: 0.5cqi;
    flex-shrink: 0;
  }

  .card__move-name {
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-size: 3.75cqi;
    font-weight: 700;
    color: #111318;
    text-shadow: 0 0.2cqi 0 rgba(255, 255, 255, 0.25);
  }

  .card__move-power {
    margin-left: auto;
    font-family: 'JetBrains Mono', monospace;
    font-size: 3.5cqi;
    font-weight: 700;
    color: #111318;
  }

  .card__move-desc {
    margin: 0;
    font-size: 2.45cqi;
    line-height: 1.24;
    font-weight: 500;
    color: #181c26;
  }

  .card__footer {
    margin-top: auto;
    padding-top: 0.9cqi;
    border-top: 0.25cqi solid rgba(17, 19, 24, 0.18);
    display: flex;
    flex-direction: column;
    gap: 0.8cqi;
    flex-shrink: 0;
  }

  .card__stack {
    display: flex;
    flex-wrap: nowrap;
    overflow: hidden;
    gap: 0.8cqi;
  }

  .card__tech-pill {
    white-space: nowrap;
    flex-shrink: 0;
    padding: 0.28cqi 1.05cqi;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.34);
    border: 0.22cqi solid rgba(17, 19, 24, 0.18);
    font-family: 'JetBrains Mono', monospace;
    font-size: 1.95cqi;
    line-height: 1.15;
    font-weight: 700;
    color: #14171f;
  }

  .card__flavor {
    margin: 0;
    font-size: 2.05cqi;
    line-height: 1.2;
    font-style: italic;
    font-weight: 500;
    color: #1e2330;
  }

  .card__meta-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5cqi;
    font-family: 'JetBrains Mono', monospace;
    font-size: 1.95cqi;
    line-height: 1.15;
    font-weight: 600;
    color: #1e2330;
  }

  .card__role {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .card__collector {
    display: inline-flex;
    align-items: center;
    gap: 1cqi;
    flex-shrink: 0;
    color: #111318;
    font-weight: 700;
  }

  .card__rarity-stars {
    color: var(--card-accent-ink);
  }

  .card__rarity-tag {
    padding: 0.22cqi 0.95cqi;
    border-radius: 0.6cqi;
    background: rgba(255, 255, 255, 0.4);
    border: 0.2cqi solid rgba(17, 19, 24, 0.18);
  }

  .holo-card[data-layout='fullart'] .card__body {
    background: #090b12;
    box-shadow:
      inset 0 0 0 0.35cqi rgba(255, 255, 255, 0.35),
      inset 0 0 0 0.8cqi rgba(0, 0, 0, 0.55);
  }

  .card__fullbleed-art {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .card__scrim {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba(7, 9, 15, 0.66) 0%,
      rgba(7, 9, 15, 0.08) 22%,
      rgba(7, 9, 15, 0.06) 44%,
      rgba(7, 9, 15, 0.72) 66%,
      rgba(7, 9, 15, 0.92) 100%
    );
  }

  .card__art-spacer {
    flex: 1 1 20cqi;
    min-height: 10cqi;
    position: relative;
    z-index: 2;
  }

  .holo-card[data-layout='fullart'] .card__stage {
    background: rgba(15, 23, 42, 0.82);
    border-color: rgba(255, 255, 255, 0.35);
    color: #f8fafc;
  }

  .holo-card[data-layout='fullart'] .card__name,
  .holo-card[data-layout='fullart'] .card__hp-value,
  .holo-card[data-layout='fullart'] .card__move-name,
  .holo-card[data-layout='fullart'] .card__move-power,
  .holo-card[data-layout='fullart'] .card__collector {
    color: #f8fafc;
    text-shadow: 0 0.35cqi 1.2cqi rgba(0, 0, 0, 0.85);
  }

  .holo-card[data-layout='fullart'] .card__hp-label {
    color: #e2e8f0;
    text-shadow: 0 0.35cqi 1cqi rgba(0, 0, 0, 0.85);
  }

  .holo-card[data-layout='fullart'] .card__ability {
    margin-top: 0;
    background: rgba(12, 16, 26, 0.72);
    border-color: rgba(255, 255, 255, 0.2);
  }

  .holo-card[data-layout='fullart'] .card__ability-badge {
    background: rgba(255, 255, 255, 0.16);
    color: #f8fafc;
  }

  .holo-card[data-layout='fullart'] .card__ability-name {
    color: #f8fafc;
  }

  .holo-card[data-layout='fullart'] .card__ability-desc,
  .holo-card[data-layout='fullart'] .card__move-desc {
    color: #e2e8f0;
    text-shadow: 0 0.3cqi 0.9cqi rgba(0, 0, 0, 0.85);
  }

  .holo-card[data-layout='fullart'] .card__move {
    margin-top: 1.2cqi;
    border-top-color: rgba(255, 255, 255, 0.22);
  }

  .holo-card[data-layout='fullart'] .card__footer {
    margin-top: 0.8cqi;
    border-top-color: rgba(255, 255, 255, 0.2);
  }

  .holo-card[data-layout='fullart'] .card__tech-pill {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.22);
    color: #f8fafc;
  }

  .holo-card[data-layout='fullart'] .card__flavor,
  .holo-card[data-layout='fullart'] .card__meta-row {
    color: #cbd5e1;
  }

  .holo-card[data-layout='fullart'] .card__rarity-stars {
    color: #fde68a;
  }

  .holo-card[data-layout='fullart'] .card__rarity-tag {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.24);
    color: #f8fafc;
  }

  .holo-card[data-rarity='gold'] .card__name,
  .holo-card[data-rarity='gold'] .card__hp-label,
  .holo-card[data-rarity='gold'] .card__move-power,
  .holo-card[data-rarity='gold'] .card__rarity-stars {
    color: #fef3c7;
  }

  .card__rim {
    position: absolute;
    inset: 0;
    z-index: 6;
    border-radius: inherit;
    pointer-events: none;
    box-shadow: inset 0 0 0 0.25cqi rgba(255, 255, 255, 0.12);
  }
</style>
