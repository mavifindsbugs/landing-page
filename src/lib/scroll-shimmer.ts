export type ScrollEntry = {
  read: () => void;
  write: () => void;
};

const subscribers = new Set<ScrollEntry>();
let rafId: number | null = null;
let listening = false;

function flush() {
  rafId = null;
  for (const entry of subscribers) {
    entry.read();
  }
  for (const entry of subscribers) {
    entry.write();
  }
}

function schedule() {
  if (rafId !== null || subscribers.size === 0) return;
  rafId = requestAnimationFrame(flush);
}

function attach() {
  if (listening || typeof window === 'undefined') return;
  listening = true;
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
}

function detach() {
  if (!listening || typeof window === 'undefined') return;
  listening = false;
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

export function subscribeScrollShimmer(entry: ScrollEntry): () => void {
  subscribers.add(entry);
  attach();
  schedule();
  return () => {
    subscribers.delete(entry);
    if (subscribers.size === 0) {
      detach();
    }
  };
}
