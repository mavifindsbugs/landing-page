<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import { ArrowUpRight, ChevronDown, Globe, X } from 'lucide-svelte';
  import { RARITY_META, type CardRarity, type ProjectCard } from '../../data/projects';
  import GithubIcon from './GithubIcon.svelte';
  import HoloCard from './HoloCard.svelte';

  const FINISHES = Object.keys(RARITY_META) as CardRarity[];

  let {
    project,
    onClose
  }: {
    project: ProjectCard | null;
    onClose: () => void;
  } = $props();

  let dialogEl: HTMLDialogElement | undefined = $state();
  let scrollEl: HTMLDivElement | undefined = $state();
  let layoutScrollEl: HTMLDivElement | undefined = $state();
  let previewRarity = $state<CardRarity | null>(null);
  let canScrollUp = $state(false);
  let canScrollDown = $state(false);
  let showScrollCue = $derived(canScrollDown && !canScrollUp);

  $effect(() => {
    if (project) {
      previewRarity = null;
    }
  });

  function selectFinish(rarity: CardRarity) {
    previewRarity = project && rarity === project.rarity ? null : rarity;
    if (layoutScrollEl && window.matchMedia('(max-width: 820px)').matches) {
      layoutScrollEl.scrollTo({ top: 0, behavior: prefersReducedMotion.current ? 'auto' : 'smooth' });
    }
  }

  function updateScrollState() {
    const el = scrollEl;
    if (!el) {
      canScrollUp = false;
      canScrollDown = false;
      return;
    }
    const maxScroll = el.scrollHeight - el.clientHeight;
    canScrollUp = el.scrollTop > 6;
    canScrollDown = maxScroll > 6 && el.scrollTop < maxScroll - 6;
  }

  $effect(() => {
    const el = scrollEl;
    const currentProject = project;
    if (!el || !currentProject) {
      canScrollUp = false;
      canScrollDown = false;
      return;
    }

    el.scrollTop = 0;
    if (layoutScrollEl) {
      layoutScrollEl.scrollTop = 0;
    }
    const frame = requestAnimationFrame(updateScrollState);
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);
    el.addEventListener('scroll', updateScrollState, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      el.removeEventListener('scroll', updateScrollState);
    };
  });

  function scrollMore() {
    const el = scrollEl;
    if (!el) return;
    el.scrollBy({ top: 220, behavior: prefersReducedMotion.current ? 'auto' : 'smooth' });
  }

  $effect(() => {
    const dialog = dialogEl;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  });

  // Safari fallback for <dialog closedby="any">
  $effect(() => {
    const dialog = dialogEl;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  });

  function handleDialogClose() {
    if (dialogEl) {
      dialogEl.returnValue = '';
    }
    previewRarity = null;
    onClose();
  }

  function formatUrl(url: string): string {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }
</script>

<dialog
  bind:this={dialogEl}
  class="inspect-dialog"
  closedby="any"
  aria-labelledby="inspect-card-title"
  onclose={handleDialogClose}
>
  {#if project}
    {@const activeRarity = previewRarity ?? project.rarity}
    <header class="mobile-bar">
      <span class="dossier-meta">
        {project.setNumber} · {project.year} · {project.stage}
      </span>

      <form method="dialog">
        <button type="submit" class="close-btn" aria-label="Close project details">
          <X size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </form>
    </header>

    <div bind:this={layoutScrollEl} class="specimen-layout">
      <div class="specimen-stage">
        <div class="specimen-card-wrap">
          <HoloCard {project} rarityOverride={previewRarity ?? undefined} size="inspect" />
        </div>

        <div class="stage-bar">
          <span class="stage-label">{RARITY_META[activeRarity].label}</span>
          <span class="stage-hint desktop-only">Esc to close</span>
          <span class="stage-hint mobile-only">Drag card to tilt</span>
        </div>
      </div>

      <div class="dossier">
        <header class="dossier-top">
          <span class="dossier-meta">
            {project.setNumber} · {project.year} · {project.stage}
          </span>

          <form method="dialog">
            <!-- svelte-ignore a11y_autofocus -->
            <button type="submit" class="close-btn" aria-label="Close project details" autofocus>
              <X size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </form>
        </header>

        <div
          class="dossier-scroll-wrap"
          class:has-scroll-top={canScrollUp}
          class:has-scroll-bottom={canScrollDown}
        >
          <div bind:this={scrollEl} class="dossier-scroll">
            <div class="dossier-head">
              <h2 id="inspect-card-title" class="dossier-title">{project.name}</h2>
              <p class="dossier-lead">{project.tagline}</p>
            </div>

            {#if project.previewImage}
              <figure class="dossier-preview">
                <img
                  src={project.previewImage}
                  alt={`${project.name} preview`}
                  loading="lazy"
                  onload={updateScrollState}
                />
              </figure>
            {/if}

            <p class="dossier-copy">{project.details}</p>

            {#if project.id === 'landing-page'}
              <section class="finishes-block" aria-label="Card finishes">
                <div class="finishes-head">
                  <span class="finishes-title">Card Finishes</span>
                  <span class="finishes-note">Preview on card</span>
                </div>

                <div class="finishes-grid">
                  {#each FINISHES as rarity (rarity)}
                    <button
                      type="button"
                      class="finish-pill"
                      class:is-selected={activeRarity === rarity}
                      aria-pressed={activeRarity === rarity}
                      onclick={() => selectFinish(rarity)}
                    >
                      {RARITY_META[rarity].label}
                    </button>
                  {/each}
                </div>
              </section>
            {/if}
          </div>

          {#if showScrollCue}
            <button
              type="button"
              class="scroll-cue"
              aria-label="Scroll down for more"
              onclick={scrollMore}
            >
              <ChevronDown size={14} strokeWidth={2.2} aria-hidden="true" />
            </button>
          {/if}
        </div>

        <dl class="spec-list">
          <div class="spec-row">
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div class="spec-row">
            <dt>Stack</dt>
            <dd class="spec-mono">{(project.fullStack ?? project.stack).join(' · ')}</dd>
          </div>
          {#if project.links.live || project.links.repo}
            <div class="spec-row">
              <dt>Links</dt>
              <dd class="spec-links">
                {#if project.links.live}
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="spec-link"
                  >
                    <Globe size={13} strokeWidth={2} aria-hidden="true" />
                    <span>{formatUrl(project.links.live)}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                {/if}
                {#if project.links.repo}
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="spec-link"
                  >
                    <GithubIcon size={13} />
                    <span>{formatUrl(project.links.repo)}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                {/if}
              </dd>
            </div>
          {/if}
        </dl>
      </div>
    </div>
  {/if}
</dialog>

<style>
  .inspect-dialog {
    margin: auto;
    padding: 0;
    width: min(940px, calc(100dvw - 2rem));
    max-height: calc(100dvh - 2rem);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    background: #111216;
    color: #f4f5f7;
    box-shadow: 0 28px 80px rgba(0, 0, 0, 0.72);
  }

  .inspect-dialog[open] {
    display: grid;
    height: min(675px, calc(100dvh - 3rem));
    overflow: hidden;
  }

  .inspect-dialog:modal {
    overscroll-behavior: contain;
  }

  .inspect-dialog::backdrop {
    overflow: hidden;
    overscroll-behavior: contain;
    background: rgba(6, 7, 10, 0.82);
    backdrop-filter: blur(8px);
  }

  .mobile-bar,
  .mobile-only {
    display: none;
  }

  .specimen-layout {
    display: grid;
    grid-template-columns: minmax(280px, 380px) minmax(0, 1fr);
    height: 100%;
    min-height: 0;
  }

  .specimen-stage {
    background: #0b0c0f;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    padding: clamp(1.4rem, 3vw, 2.2rem);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    min-height: 0;
  }

  .specimen-card-wrap {
    width: min(100%, 310px);
    margin-block: auto;
  }

  .stage-bar {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding-top: 0.85rem;
    border-top: 1px solid rgba(255, 255, 255, 0.07);
    flex-shrink: 0;
  }

  .stage-label,
  .stage-hint {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    color: #646a76;
  }

  .stage-label {
    color: #8b919e;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .stage-hint {
    flex-shrink: 0;
  }

  .dossier {
    padding: clamp(1.4rem, 3vw, 2.2rem);
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }

  .dossier-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-shrink: 0;
    margin-bottom: 1.1rem;
  }

  .dossier-meta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.74rem;
    letter-spacing: 0.06em;
    color: #8b919e;
  }

  .close-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: transparent;
    color: #8b919e;
    cursor: pointer;
    transition: color 140ms ease, border-color 140ms ease, background 140ms ease;
  }

  .close-btn:hover {
    color: #f4f5f7;
    border-color: rgba(255, 255, 255, 0.26);
    background: rgba(255, 255, 255, 0.05);
  }

  .dossier-scroll-wrap {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  .dossier-scroll-wrap::before,
  .dossier-scroll-wrap::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    height: 1rem;
    z-index: 6;
    pointer-events: none;
    opacity: 0;
    transition: opacity 180ms ease;
  }

  .dossier-scroll-wrap::before {
    top: 0;
    background: radial-gradient(farthest-side at 50% 0, rgba(0, 0, 0, 0.55), transparent);
  }

  .dossier-scroll-wrap::after {
    bottom: 0;
    background: radial-gradient(farthest-side at 50% 100%, rgba(0, 0, 0, 0.55), transparent);
  }

  .dossier-scroll-wrap.has-scroll-top::before,
  .dossier-scroll-wrap.has-scroll-bottom::after {
    opacity: 1;
  }

  .dossier-scroll {
    --scrollbar-thumb: rgba(255, 255, 255, 0.16);
    --scrollbar-track: transparent;
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-right: 0.55rem;
    padding-bottom: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1.15rem;
    scrollbar-width: thin;
    scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
  }

  .scroll-cue {
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translate(-50%, 50%);
    z-index: 8;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: #14161c;
    color: #cbd5e1;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
    transition: color 140ms ease, border-color 140ms ease, transform 140ms ease;
  }

  .scroll-cue:hover {
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, calc(50% + 1px));
  }

  @supports not (scrollbar-color: auto) {
    .dossier-scroll {
      scrollbar-width: auto;
    }

    .dossier-scroll::-webkit-scrollbar {
      width: 6px;
    }

    .dossier-scroll::-webkit-scrollbar-thumb {
      background: var(--scrollbar-thumb);
      border-radius: 999px;
    }

    .dossier-scroll::-webkit-scrollbar-track {
      background: var(--scrollbar-track);
    }
  }

  .dossier-head {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .dossier-title {
    margin: 0;
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-size: clamp(1.65rem, 2.8vw, 2.15rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.08;
    color: #f4f5f7;
  }

  .dossier-lead {
    margin: 0;
    font-size: 0.96rem;
    color: #a1a7b3;
    line-height: 1.45;
  }

  .dossier-preview {
    margin: 0;
    flex-shrink: 0;
    aspect-ratio: 16 / 10;
    border-radius: 6px;
    overflow: clip;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: #090a0d;
  }

  .dossier-preview img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }

  .dossier-copy {
    margin: 0;
    font-size: 0.92rem;
    line-height: 1.65;
    color: #d4d7de;
  }

  .finishes-block {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    padding-top: 0.25rem;
  }

  .finishes-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .finishes-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #8b919e;
  }

  .finishes-note {
    font-size: 0.76rem;
    color: #646a76;
  }

  .finishes-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .finish-pill {
    padding: 0.36rem 0.68rem;
    border-radius: 6px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.03);
    color: #9ba1ae;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    cursor: pointer;
    transition: color 140ms ease, border-color 140ms ease, background 140ms ease;
  }

  .finish-pill:hover {
    color: #f4f5f7;
    border-color: rgba(255, 255, 255, 0.22);
  }

  .finish-pill.is-selected {
    color: #f4f5f7;
    border-color: rgba(255, 255, 255, 0.36);
    background: rgba(255, 255, 255, 0.08);
  }

  .spec-list {
    margin: 0;
    padding: 0;
    min-width: 0;
    flex-shrink: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .spec-row {
    display: grid;
    grid-template-columns: 72px minmax(0, 1fr);
    gap: 1rem;
    padding: 0.72rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    align-items: baseline;
  }

  .spec-row dt {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #8b919e;
  }

  .spec-row dd {
    margin: 0;
    min-width: 0;
    max-width: 100%;
    overflow-wrap: anywhere;
    font-size: 0.86rem;
    color: #f4f5f7;
    line-height: 1.5;
  }

  .spec-row dd.spec-mono {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.78rem;
    color: #cbd5e1;
  }

  .spec-links {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    min-width: 0;
    max-width: 100%;
  }

  .spec-link {
    display: inline-flex;
    align-items: flex-start;
    gap: 0.35rem;
    width: fit-content;
    max-width: 100%;
    min-width: 0;
    color: #f4f5f7;
    text-decoration: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.22);
    transition: border-color 140ms ease, color 140ms ease;
  }

  .spec-link span {
    min-width: 0;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .spec-link :global(svg) {
    flex-shrink: 0;
    margin-top: 0.22rem;
  }

  .spec-link:hover {
    color: #ffffff;
    border-color: #ffffff;
  }

  @media (max-width: 820px) {
    .inspect-dialog {
      width: 100dvw;
      max-width: 100dvw;
      height: 100dvh;
      max-height: 100dvh;
      margin: 0;
      border: 0;
      border-radius: 0;
      box-shadow: none;
    }

    .inspect-dialog[open] {
      display: flex;
      flex-direction: column;
      height: 100dvh;
      max-height: 100dvh;
      overflow: hidden;
    }

    .inspect-dialog::backdrop {
      backdrop-filter: none;
      background: #0e0f13;
    }

    .mobile-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      flex-shrink: 0;
      padding: calc(0.75rem + env(safe-area-inset-top)) 1rem 0.75rem;
      background: #111216;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .mobile-bar .dossier-meta {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .close-btn {
      width: 2.25rem;
      height: 2.25rem;
    }

    .specimen-layout {
      display: flex;
      flex-direction: column;
      flex: 1 1 auto;
      min-height: 0;
      min-width: 0;
      width: 100%;
      height: auto;
      overflow-y: auto;
      overflow-x: clip;
      -webkit-overflow-scrolling: touch;
      padding-bottom: calc(1.75rem + env(safe-area-inset-bottom));
    }

    .specimen-stage {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      flex-shrink: 0;
      border-right: 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      padding: 1.25rem 1rem 0.9rem;
      gap: 0.9rem;
    }

    .specimen-card-wrap {
      width: min(230px, 64vw);
      margin-inline: auto;
    }

    .desktop-only {
      display: none;
    }

    .mobile-only {
      display: inline;
    }

    .dossier {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      flex: 0 0 auto;
      height: auto;
      min-height: auto;
      padding: 1.25rem 1rem 0;
      overflow: visible;
    }

    .dossier-top {
      display: none;
    }

    .dossier-scroll-wrap,
    .dossier-scroll {
      flex: 0 0 auto;
      min-width: 0;
      min-height: auto;
      width: 100%;
      height: auto;
      overflow: visible;
      padding: 0;
    }

    .dossier-scroll-wrap::before,
    .dossier-scroll-wrap::after,
    .scroll-cue {
      display: none;
    }

    .dossier-title,
    .dossier-lead,
    .dossier-copy {
      min-width: 0;
      overflow-wrap: break-word;
    }

    .spec-list {
      margin-top: 1.5rem;
      width: 100%;
      min-width: 0;
      flex: 0 0 auto;
    }

    .spec-row {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.3rem;
      padding: 0.8rem 0;
    }
  }
</style>
