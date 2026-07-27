import { useEffect } from "react";

const clamp = (value, minimum, maximum) => Math.min(Math.max(value, minimum), maximum);

function stepSpring(layer, stiffness, damping, delta) {
  const force = (layer.target - layer.current) * stiffness;
  layer.velocity = (layer.velocity + force * delta) * Math.exp(-damping * delta);
  layer.current += layer.velocity * delta;
}

export function useHeroTitleMotion({ sectionRef, titleLineOneRef, titleLineTwoRef }) {
  useEffect(() => {
    const section = sectionRef.current;
    const lineOne = titleLineOneRef.current;
    const lineTwo = titleLineTwoRef.current;
    const desktop = window.matchMedia("(min-width: 1101px) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!section || !lineOne || !lineTwo || !desktop.matches || reducedMotion.matches) {
      return undefined;
    }

    const firstLine = { current: 0, target: 0, velocity: 0 };
    const secondLine = { current: 0, target: 0, velocity: 0 };
    let frameId;
    let isInteractive = false;
    let lastFrame = performance.now();

    const startRender = () => {
      if (frameId) return;
      lastFrame = performance.now();
      frameId = requestAnimationFrame(render);
    };

    const reset = () => {
      firstLine.target = 0;
      secondLine.target = 0;
      startRender();
    };

    const updateTarget = (event) => {
      if (!isInteractive) return;

      const titleBounds = lineOne.closest(".heroTitle")?.getBoundingClientRect();
      if (!titleBounds || event.clientY < titleBounds.top - 44 || event.clientY > titleBounds.bottom + 44) {
        reset();
        return;
      }

      const offsetFor = (line) => {
        const bounds = line.getBoundingClientRect();
        const centre = bounds.top + bounds.height / 2;
        return clamp((centre - event.clientY) * 0.24, -38, 38);
      };

      const firstBounds = lineOne.getBoundingClientRect();
      const secondBounds = lineTwo.getBoundingClientRect();
      const isOverFirstLine = event.clientY >= firstBounds.top && event.clientY <= firstBounds.bottom;
      const isOverSecondLine = event.clientY >= secondBounds.top && event.clientY <= secondBounds.bottom;

      firstLine.target = isOverFirstLine || isOverSecondLine ? -28 : offsetFor(lineOne);
      secondLine.target = isOverSecondLine ? -28 : isOverFirstLine ? 0 : offsetFor(lineTwo) * 0.86;
      startRender();
    };

    const render = (time) => {
      const delta = Math.min((time - lastFrame) / 1000, 0.04);
      lastFrame = time;

      stepSpring(firstLine, 120, 15, delta);
      stepSpring(secondLine, 96, 13, delta);

      lineOne.style.transform = `translate3d(0, ${firstLine.current.toFixed(2)}px, 0)`;
      lineTwo.style.transform = `translate3d(0, ${secondLine.current.toFixed(2)}px, 0)`;
      const moving =
        Math.abs(firstLine.target - firstLine.current) > 0.05 ||
        Math.abs(secondLine.target - secondLine.current) > 0.05 ||
        Math.abs(firstLine.velocity) > 0.05 ||
        Math.abs(secondLine.velocity) > 0.05;
      frameId = moving ? requestAnimationFrame(render) : 0;
    };

    const entryTimer = window.setTimeout(() => {
      isInteractive = true;
    }, 1900);

    section.addEventListener("pointermove", updateTarget);
    section.addEventListener("pointerleave", reset);

    return () => {
      window.clearTimeout(entryTimer);
      section.removeEventListener("pointermove", updateTarget);
      section.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(frameId);
      lineOne.style.removeProperty("transform");
      lineTwo.style.removeProperty("transform");
    };
  }, [sectionRef, titleLineOneRef, titleLineTwoRef]);
}
