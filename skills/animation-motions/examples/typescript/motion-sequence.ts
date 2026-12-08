/**
 * A dependency-free Web Animations API example for a state-driven panel.
 * The component should also manage `hidden`/`inert`, ARIA state, and focus.
 */
const activeAnimations = new WeakMap<HTMLElement, Animation>();

export async function setPanelOpen(
  element: HTMLElement,
  open: boolean,
  signal?: AbortSignal,
): Promise<void> {
  if (signal?.aborted) return;

  const previous = activeAnimations.get(element);
  previous?.cancel();

  element.dataset.state = open ? "open" : "closed";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reduceMotion) return;

  const closed = { opacity: 0, transform: "translateY(-0.5rem) scale(0.98)" };
  const opened = { opacity: 1, transform: "translateY(0) scale(1)" };
  const animation = element.animate(open ? [closed, opened] : [opened, closed], {
    duration: open ? 220 : 160,
    easing: open ? "cubic-bezier(0.2, 0.8, 0.2, 1)" : "ease-in",
    fill: "both",
  });

  activeAnimations.set(element, animation);
  const cancel = () => animation.cancel();
  signal?.addEventListener("abort", cancel, { once: true });

  try {
    await animation.finished;
  } catch {
    // Cancellation is expected when a new state or user action supersedes it.
  } finally {
    signal?.removeEventListener("abort", cancel);
    if (activeAnimations.get(element) === animation) {
      activeAnimations.delete(element);
      animation.cancel(); // Return to the CSS state selected by data-state.
    }
  }
}
