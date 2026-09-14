import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_SQUARES = [
  { x: 4, baseY: 1.12, size: 10, depth: 23, xDirection: -0.86, yDirection: 0.22, response: 0.3 },
  { x: 23, baseY: 1.2, size: 42, depth: 34, xDirection: 0.78, yDirection: -0.14, response: 0.38 },
  { x: 67, baseY: 1.31, size: 8, depth: 18, xDirection: -0.72, yDirection: 0.18, response: 0.26 },
  { x: 91, baseY: 1.42, size: 26, depth: 29, xDirection: 0.88, yDirection: -0.21, response: 0.35 },
  { x: 42, baseY: 1.55, size: 6, depth: 20, xDirection: -0.8, yDirection: 0.26, response: 0.28 },
  { x: 76, baseY: 1.67, size: 48, depth: 40, xDirection: 0.7, yDirection: 0.16, response: 0.42 },
  { x: 13, baseY: 1.82, size: 18, depth: 27, xDirection: 0.9, yDirection: -0.19, response: 0.34 },
  { x: 54, baseY: 1.94, size: 10, depth: 21, xDirection: -0.76, yDirection: 0.2, response: 0.29 },
  { x: 96, baseY: 2.08, size: 34, depth: 33, xDirection: 0.66, yDirection: -0.16, response: 0.4 },
  { x: 30, baseY: 2.22, size: 14, depth: 24, xDirection: -0.91, yDirection: 0.24, response: 0.31 },
  { x: 6, baseY: 2.39, size: 44, depth: 38, xDirection: 0.74, yDirection: -0.2, response: 0.44 },
  { x: 61, baseY: 2.51, size: 8, depth: 17, xDirection: -0.7, yDirection: 0.18, response: 0.27 },
  { x: 84, baseY: 2.66, size: 22, depth: 28, xDirection: 0.87, yDirection: -0.24, response: 0.36 },
  { x: 18, baseY: 2.79, size: 10, depth: 19, xDirection: -0.82, yDirection: 0.16, response: 0.3 },
  { x: 46, baseY: 2.94, size: 50, depth: 42, xDirection: 0.68, yDirection: 0.2, response: 0.46 },
  { x: 72, baseY: 3.09, size: 15, depth: 25, xDirection: -0.77, yDirection: -0.17, response: 0.33 },
  { x: 35, baseY: 3.25, size: 30, depth: 31, xDirection: 0.85, yDirection: 0.22, response: 0.39 },
  { x: 93, baseY: 3.42, size: 7, depth: 18, xDirection: -0.89, yDirection: -0.15, response: 0.28 },
  { x: 9, baseY: 3.58, size: 36, depth: 35, xDirection: 0.73, yDirection: 0.2, response: 0.41 },
  { x: 57, baseY: 3.74, size: 12, depth: 22, xDirection: -0.8, yDirection: -0.2, response: 0.32 },
  { x: 80, baseY: 3.9, size: 42, depth: 39, xDirection: 0.64, yDirection: 0.18, response: 0.43 },
  { x: 26, baseY: 4.12, size: 6, depth: 16, xDirection: -0.92, yDirection: -0.18, response: 0.26 },
  { x: 39, baseY: 1.26, size: 13, depth: 22, xDirection: 0.71, yDirection: 0.15, response: 0.31 },
  { x: 71, baseY: 1.48, size: 28, depth: 30, xDirection: -0.83, yDirection: -0.18, response: 0.37 },
  { x: 52, baseY: 1.76, size: 7, depth: 17, xDirection: 0.88, yDirection: 0.21, response: 0.27 },
  { x: 87, baseY: 2.01, size: 16, depth: 24, xDirection: -0.74, yDirection: -0.16, response: 0.33 },
  { x: 45, baseY: 2.31, size: 38, depth: 33, xDirection: 0.76, yDirection: 0.19, response: 0.4 },
  { x: 69, baseY: 2.72, size: 9, depth: 18, xDirection: -0.9, yDirection: -0.2, response: 0.28 },
  { x: 14, baseY: 3.16, size: 24, depth: 27, xDirection: 0.81, yDirection: 0.17, response: 0.35 },
  { x: 64, baseY: 3.48, size: 11, depth: 20, xDirection: -0.68, yDirection: -0.18, response: 0.3 },
  { x: 41, baseY: 3.82, size: 46, depth: 37, xDirection: 0.79, yDirection: 0.2, response: 0.44 },
  { x: 97, baseY: 4.04, size: 14, depth: 23, xDirection: -0.87, yDirection: -0.14, response: 0.32 },
];

export function AboutIntro({ locale = "en" }) {
  const sceneRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const stage = scene.querySelector(".aboutSceneStage");
    const label = scene.querySelector(".aboutIntroKicker");
    const title = scene.querySelector(".aboutIntroSection h2");
    const copy = scene.querySelector(".aboutIntroSection p:last-child");
    const squareStates = Array.from(scene.querySelectorAll(".aboutPixels span")).map((node, index) => ({
      node,
      ...ABOUT_SQUARES[index],
      currentX: 0,
      currentY: 0,
    }));

    let renderFrameId = 0;
    let scrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let lastFrameTime = performance.now();
    let isVisible = false;

    const scrollTrigger = ScrollTrigger.create({
      trigger: scene,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (trigger) => {
        scrollProgress = trigger.progress;
      },
    });

    const revealContext = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: "top 36%",
          toggleActions: "play none none reverse",
          invalidateOnRefresh: true,
        },
      });

      gsap.set([label, title, copy], { autoAlpha: 0 });
      gsap.set(label, { y: 18 });
      gsap.set(title, { y: 76, scaleY: 1.06, transformOrigin: "50% 100%" });
      gsap.set(copy, { y: 26 });

      timeline
        .to(label, { autoAlpha: 1, y: 0, duration: 0.52, ease: "power3.out" })
        .to(title, { autoAlpha: 1, y: 0, scaleY: 1, duration: 1.08, ease: "expo.out" }, "-=0.14")
        .to(copy, { autoAlpha: 1, y: 0, duration: 0.76, ease: "power3.out" }, "-=0.5");
    }, scene);

    const handlePointerMove = (event) => {
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
      pointerY = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
    };

    const resetPointer = () => {
      pointerX = 0;
      pointerY = 0;
    };

    const renderSquares = (time) => {
      if (!isVisible || document.hidden) {
        renderFrameId = 0;
        return;
      }

      const stageHeight = stage?.clientHeight || window.innerHeight;
      const delta = Math.min((time - lastFrameTime) / 1000, 0.05);
      lastFrameTime = time;
      const verticalTravel = stageHeight * 4.65;

      squareStates.forEach((square) => {
        const follow = 1 - Math.exp(-delta / square.response);
        const targetX = pointerX * square.depth;
        const targetY = pointerY * square.depth * 0.38;
        square.currentX += (targetX - square.currentX) * follow;
        square.currentY += (targetY - square.currentY) * follow;

        const vertical = square.baseY * stageHeight - scrollProgress * verticalTravel;
        square.node.style.transform = `translate3d(${square.currentX.toFixed(2)}px, ${(vertical + square.currentY).toFixed(2)}px, 0)`;
      });
      renderFrameId = window.requestAnimationFrame(renderSquares);
    };

    const startRendering = () => {
      if (renderFrameId || !isVisible || document.hidden) return;
      lastFrameTime = performance.now();
      renderFrameId = window.requestAnimationFrame(renderSquares);
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startRendering();
        } else if (renderFrameId) {
          window.cancelAnimationFrame(renderFrameId);
          renderFrameId = 0;
        }
      },
      { rootMargin: "20% 0px" },
    );

    const handleVisibilityChange = () => {
      if (document.hidden && renderFrameId) {
        window.cancelAnimationFrame(renderFrameId);
        renderFrameId = 0;
      } else {
        startRendering();
      }
    };

    visibilityObserver.observe(scene);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    stage?.addEventListener("pointermove", handlePointerMove, { passive: true });
    stage?.addEventListener("pointerleave", resetPointer);
    return () => {
      window.cancelAnimationFrame(renderFrameId);
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      scrollTrigger.kill();
      revealContext.revert();
      stage?.removeEventListener("pointermove", handlePointerMove);
      stage?.removeEventListener("pointerleave", resetPointer);
    };
  }, []);

  return (
    <section className="aboutScene" id="about" ref={sceneRef}>
      <div className="aboutSceneStage">
        <div className="aboutIntroSection" translate="no">
          <Container className="aboutIntroInner">
            <div className="aboutIntroContent">
              <SectionLabel dark variant="brace" className="aboutIntroKicker">
                {locale === "zh" ? "关于我" : "About"}
              </SectionLabel>
              <h2 className={locale === "zh" ? "aboutIntroTitleZh" : undefined}>
                {locale === "zh" ? (
                  <>
                    <span>我通过产品设计</span>
                    <em>让复杂变得简单<span className="aboutIntroPunctuation">。</span></em>
                  </>
                ) : (
                  <>I design products that make<br /><em>complexity feel simple.</em></>
                )}
              </h2>
              <p className={locale === "zh" ? "zhCopy" : undefined}>
                {locale === "zh"
                  ? "我以产品思维梳理复杂问题，通过交互与视觉建立清晰秩序，让数字体验更自然、更有意义。"
                  : "I use product thinking to untangle complex problems, creating clarity through interaction and visual design so digital experiences feel more natural and meaningful."}
              </p>
            </div>
            <div className="aboutPixels" aria-hidden="true">
              {ABOUT_SQUARES.map((square, index) => (
                <span
                  key={index}
                  style={{
                    "--square-x": `${square.x}%`,
                    "--square-size": `${square.size}px`,
                  }}
                />
              ))}
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
