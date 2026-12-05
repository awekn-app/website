"use client";

import { useEffect } from "react";

/**
 * The one entrance language (PLAN 6.1), driven from one place. Every element with `data-reveal`
 * (headings, their lines, video trays) gets `data-in` the first time 20% of it is visible; the CSS
 * in tokens.css does the focus-in. Mounted once in the layout; it also picks up elements that
 * arrive later (client navigations) through a MutationObserver. Under reduced motion the CSS never
 * hides anything, so this only marks elements.
 */
export function RevealObserver() {
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -4% 0px" },
    );
    const scan = (root: ParentNode) => {
      root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (n instanceof Element) {
            if (n.hasAttribute("data-reveal")) scan(n.parentElement ?? document);
            else scan(n);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
