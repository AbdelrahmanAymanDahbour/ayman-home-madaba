"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = ".reveal:not(.is-visible)";

function collectRevealTargets(node: Node): HTMLElement[] {
  if (!(node instanceof HTMLElement)) return [];
  const targets: HTMLElement[] = [];
  if (node.matches(REVEAL_SELECTOR)) {
    targets.push(node);
  }
  targets.push(...node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
  return targets;
}

/**
 * Adds the `is-visible` class to every `.reveal` element when it scrolls into view,
 * including dynamically mounted elements (e.g. filtered category cards).
 * Respects prefers-reduced-motion: in that case everything is visible immediately.
 */
export function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io =
      !reduce && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, observer) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  observer.unobserve(entry.target);
                }
              }
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
          )
        : null;

    const observeElement = (el: HTMLElement) => {
      if (reduce || !io) {
        el.classList.add("is-visible");
        return;
      }
      io.observe(el);
    };

    document
      .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
      .forEach(observeElement);

    const mo =
      "MutationObserver" in window
        ? new MutationObserver((mutations) => {
            for (const mutation of mutations) {
              for (const node of mutation.addedNodes) {
                collectRevealTargets(node).forEach(observeElement);
              }
            }
          })
        : null;

    mo?.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo?.disconnect();
      io?.disconnect();
    };
  }, []);
}
