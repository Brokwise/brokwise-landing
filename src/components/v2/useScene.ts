import { useEffect, useRef } from "react";
import gsap from "gsap";

export type Parts = (name: string) => HTMLElement[];

/**
 * A small looping or one-shot animation inside an element. `build` gets a finder for
 * data-a="name" parts and returns the timeline. It plays once half the element is on screen
 * and pauses when it leaves. `replay` also runs it again on hover or tap. With reduced motion
 * nothing is built, so the markup must be the finished picture.
 * `build` must be defined outside the component.
 */
export function useScene<T extends HTMLElement>(build: (q: Parts) => gsap.core.Timeline, replay = false) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = build((name) => gsap.utils.toArray<HTMLElement>(`[data-a="${name}"]`, root)).pause(0);
      const seen = new IntersectionObserver((entries) => tl.paused(!entries[entries.length - 1].isIntersecting), { threshold: 0.5 });
      seen.observe(root);
      // mid-play it is left alone, so moving across a card never makes it stutter
      const again = () => tl.progress() === 1 && tl.restart();
      if (replay) {
        root.addEventListener("pointerenter", again);
        root.addEventListener("click", again);
      }
      return () => {
        seen.disconnect();
        root.removeEventListener("pointerenter", again);
        root.removeEventListener("click", again);
      };
    });
    return () => mm.revert();
  }, [build, replay]);
  return ref;
}
