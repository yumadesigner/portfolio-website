import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useSectionReveal(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const revealNodes = Array.from(section.querySelectorAll("[data-reveal]"));
    if (!revealNodes.length) return undefined;

    const context = gsap.context(() => {
      const cardNodes = revealNodes.filter((node) => node.dataset.reveal === "card");
      const nonCardNodes = revealNodes.filter((node) => node.dataset.reveal !== "card");

      cardNodes.forEach((node) => {
        const cardContent = node.querySelectorAll("span, p, h3");
        gsap.set(node, { autoAlpha: 0, y: 132, scale: 0.95, transformOrigin: "50% 100%" });
        gsap.set(cardContent, { autoAlpha: 0, y: 26 });

        const cardTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: node,
            start: "top 88%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
          },
        });

        cardTimeline
          .to(node, { autoAlpha: 1, y: 0, scale: 1, duration: 1.16, ease: "power4.out" })
          .to(cardContent, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" }, "-=0.58");

        gsap.to(node, {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          toggleActions: "play none none reverse",
          invalidateOnRefresh: true,
        },
      });

      nonCardNodes.forEach((node) => {
        const type = node.dataset.reveal || "copy";
        const delay = Number(node.dataset.revealDelay || 0) / 1000;
        const image = type === "image" || type === "card" ? node.querySelector("img") : null;

        if (type === "title") {
          gsap.set(node, {
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)",
            y: 104,
            scaleY: 1.16,
            transformOrigin: "0% 100%",
          });
          timeline.to(node, {
            autoAlpha: 1,
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            scaleY: 1,
            duration: 1.08,
            ease: "expo.out",
          }, delay);
          return;
        }

        if (type === "image") {
          gsap.set(node, { autoAlpha: 1, clipPath: "inset(0 0 100% 0)" });
          if (image) gsap.set(image, { scale: 1.18, transformOrigin: "center center" });
          timeline.to(node, { clipPath: "inset(0 0 0% 0)", duration: 1.14, ease: "power4.inOut" }, delay);
          if (image) timeline.to(image, { scale: 1, duration: 1.42, ease: "expo.out" }, delay + 0.06);
          return;
        }

        if (type === "table") {
          gsap.set(node, { autoAlpha: 0, y: 72, clipPath: "inset(0 0 100% 0)" });
          timeline.to(node, { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.98, ease: "power4.out" }, delay);
          return;
        }

        if (type === "row") {
          gsap.set(node, { autoAlpha: 0, y: 32 });
          timeline.to(node, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, delay);
          return;
        }

        if (type === "label") {
          gsap.set(node, { autoAlpha: 0, y: 24 });
          timeline.to(node, { autoAlpha: 1, y: 0, duration: 0.56, ease: "power3.out" }, delay);
          return;
        }

        gsap.set(node, { autoAlpha: 0, y: 64, filter: "blur(10px)" });
        timeline.to(node, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.84, ease: "power3.out" }, delay);
      });
    }, section);

    return () => context.revert();
  }, [sectionRef]);
}
