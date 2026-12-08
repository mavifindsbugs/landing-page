<script lang="ts">
  import { Globe } from 'lucide-svelte';
  import { REAL_PROJECTS, SITE, type ProjectCard } from './data/projects';
  import CardInspectModal from './lib/components/CardInspectModal.svelte';
  import GithubIcon from './lib/components/GithubIcon.svelte';
  import HoloCard from './lib/components/HoloCard.svelte';

  let selectedProject = $state<ProjectCard | null>(null);
  let openedByPointer = false;
  let lastTriggerEl: HTMLButtonElement | null = null;

  function openProject(project: ProjectCard, event: MouseEvent & { currentTarget: HTMLButtonElement }) {
    openedByPointer = event.detail > 0;
    lastTriggerEl = event.currentTarget;
    selectedProject = project;
  }

  function handleCloseModal() {
    selectedProject = null;
    if (openedByPointer && lastTriggerEl) {
      const target = lastTriggerEl;
      requestAnimationFrame(() => target.blur());
    }
    openedByPointer = false;
    lastTriggerEl = null;
  }
</script>

<div class="page-shell">
  <header class="site-header">
    <img src={SITE.avatar} alt={SITE.name} class="site-avatar" width="48" height="48" />
    <h1 class="site-name">{SITE.name}</h1>
    <p class="site-bio">{SITE.bio}</p>

    <nav class="header-links" aria-label="Links">
      <a href={SITE.github} target="_blank" rel="noopener noreferrer" class="header-link">
        <GithubIcon size={15} />
        <span>GitHub</span>
      </a>
    </nav>
  </header>

  <main>
    <div class="binder-grid">
      {#each REAL_PROJECTS as project (project.id)}
        <div class="binder-slot">
          <button
            type="button"
            class="card-trigger"
            aria-label={`Inspect ${project.name}`}
            onclick={(event) => openProject(project, event)}
          >
            <HoloCard {project} />
          </button>

          <div class="slot-caption">
            <span class="slot-left">
              <span class="slot-index">{project.setNumber.split('/')[0]}</span>
              <span class="slot-name">{project.name}</span>
            </span>

            {#if project.links.live || project.links.repo}
              <div class="slot-links">
                {#if project.links.live}
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="slot-link"
                  >
                    <Globe size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Live</span>
                  </a>
                {/if}
                {#if project.links.repo}
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="slot-link"
                  >
                    <GithubIcon size={13} />
                    <span>Code</span>
                  </a>
                {/if}
              </div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </main>

  <footer class="site-footer">
    <span>2026</span>
    <a href="https://hover-tilt.simey.me" target="_blank" rel="noopener noreferrer">
      Built with Svelte 5 &amp; hover-tilt
    </a>
  </footer>
</div>

<CardInspectModal project={selectedProject} onClose={handleCloseModal} />

<style>
  .page-shell {
    width: min(1160px, 100%);
    margin-inline: auto;
    padding: clamp(2rem, 5vw, 4rem) clamp(1.25rem, 4vw, 2.5rem) 3rem;
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
  }

  .site-header {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'avatar name links'
      'avatar bio links';
    align-items: center;
    column-gap: 1rem;
    row-gap: 0.25rem;
    padding-bottom: 1.75rem;
    border-bottom: 1px solid var(--line);
  }

  .site-avatar {
    grid-area: avatar;
    width: 48px;
    height: 48px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    object-fit: cover;
    background: #15171d;
  }

  .site-name {
    grid-area: name;
    margin: 0;
    align-self: end;
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-size: clamp(1.35rem, 2.5vw, 1.85rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  .site-bio {
    grid-area: bio;
    margin: 0;
    align-self: start;
    font-size: 0.94rem;
    color: var(--muted);
    max-width: 56ch;
  }

  .header-links {
    grid-area: links;
    justify-self: end;
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 0.9rem;
    color: var(--muted);
  }

  .header-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    white-space: nowrap;
    text-decoration: none;
    transition: color 140ms ease, border-color 140ms ease, background 140ms ease;
  }

  .header-link:hover {
    color: var(--fg);
  }

  @media (max-width: 640px) {
    .site-header {
      grid-template-areas:
        'avatar name links'
        'bio bio bio';
      column-gap: 0.75rem;
      row-gap: 0.85rem;
      padding-bottom: 1.35rem;
    }

    .site-avatar {
      width: 40px;
      height: 40px;
    }

    .site-name {
      align-self: center;
      font-size: clamp(1rem, 4.4vw, 1.35rem);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .site-bio {
      font-size: 0.88rem;
      line-height: 1.5;
    }

    .header-links {
      gap: 0.5rem;
    }

    .header-link {
      padding: 0.35rem 0.65rem;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.03);
      font-size: 0.8rem;
      color: #d4d7de;
    }
  }

  .binder-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 275px), 1fr));
    gap: clamp(1.75rem, 3vw, 2.5rem);
    align-items: start;
  }

  .binder-slot {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .card-trigger {
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    border-radius: 4.55% / 3.5%;
    cursor: pointer;
    text-align: inherit;
    -webkit-appearance: none;
    appearance: none;
    -webkit-tap-highlight-color: transparent;
  }

  .card-trigger:hover {
    z-index: 5;
  }

  .card-trigger:focus:not(:focus-visible) {
    outline: none;
  }

  .slot-caption {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    padding-inline: 0.2rem;
  }

  .slot-left {
    display: inline-flex;
    align-items: baseline;
    gap: 0.55rem;
    min-width: 0;
  }

  .slot-index {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    color: var(--muted);
  }

  .slot-name {
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-size: 0.94rem;
    font-weight: 600;
    color: var(--fg);
  }

  .slot-links {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    flex-shrink: 0;
  }

  .slot-link {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-size: 0.78rem;
    color: var(--muted);
    text-decoration: none;
    transition: color 140ms ease;
  }

  .slot-link:hover {
    color: var(--fg);
  }

  .site-footer {
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--line);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .site-footer a {
    text-decoration: none;
    transition: color 140ms ease;
  }

  .site-footer a:hover {
    color: var(--fg);
  }
</style>
