import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sectionPairs = [
  [".heroSection", "#projects"],
  ["#projects", "#about"],
  ["#skills", "#contact"],
];

export function SectionSheetTransitions() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      sectionPairs.forEach(([currentSelector, nextSelector]) => {
        const current = document.querySelector(currentSelector);
        const next = document.querySelector(nextSelector);
        if (!current || !next) return;

        next.classList.add("sheetIncomingSection");

        ScrollTrigger.create({
          trigger: next,
          start: "top bottom",
          end: "top top",
          pin: current,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });
      });
    });

    return () => context.revert();
  }, []);

  return null;
}
