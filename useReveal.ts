import { useEffect } from "react";
import { useLocation } from "@/hooks/useRouter";

/**
 * Adds a smooth "reveal on scroll" behaviour to every element with the
 * `reveal` class — including elements added later (filtered cards, quiz
 * results, submitted forms) through a MutationObserver.
 */
export function useReveal() {
  const { path } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (
      prefersReduced ||
      !("IntersectionObserver" in window) ||
      !("MutationObserver" in window)
    ) {
      document
        .querySelectorAll<HTMLElement>(".reveal")
        .forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          target.classList.add("is-visible");
          observer.unobserve(target);
          window.setTimeout(() => {
            target.classList.add("reveal-done");
            target.style.transitionDelay = "";
          }, 720);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)").forEach((node) => {
        observer.observe(node);
      });
    };

    scan();

    const mutation = new MutationObserver(() => scan());
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [path]);
}
