import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AboutIntro } from "./components/AboutIntro";
import { Contact } from "./components/Contact";
import { CustomCursor } from "./components/CustomCursor";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Profile } from "./components/Profile";
import { SelectedWork } from "./components/SelectedWork";
import { SectionSheetTransitions } from "./components/SectionSheetTransitions";
import { WhatIBring } from "./components/WhatIBring";
import { GlobalNavigation } from "./components/GlobalNavigation";
import { FreshEyeCaseStudy } from "./pages/FreshEyeCaseStudy";
import { EngageCaseStudy } from "./pages/EngageCaseStudy";
import { MohaCaseStudy } from "./pages/MohaCaseStudy";
import { CloudMateCaseStudy } from "./pages/CloudMateCaseStudy";
import "./styles.css";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

function PortfolioHome({ locale = "en" }) {
  const [activeHref, setActiveHref] = useState("#projects");
  const [indicatorStyle, setIndicatorStyle] = useState({ opacity: 0 });
  const smoothScrollRef = useRef(null);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    return () => {
      document.documentElement.lang = "en";
    };
  }, [locale]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      smoothScrollRef.current = {
        scrollTo: (target) => window.scrollTo({ top: typeof target === "number" ? target : 0, behavior: "smooth" }),
      };
      return () => {
        smoothScrollRef.current = null;
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1,
      autoRaf: false,
    });

    const render = (time) => lenis.raf(time * 1000);
    const handleScroll = () => ScrollTrigger.update();
    const handleProgrammaticScroll = (event) => lenis.scrollTo(event.detail?.top ?? 0, { duration: 1.15 });

    lenis.on("scroll", handleScroll);
    gsap.ticker.add(render);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("portfolio:smooth-scroll", handleProgrammaticScroll);
    smoothScrollRef.current = lenis;

    return () => {
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      gsap.ticker.remove(render);
      window.removeEventListener("portfolio:smooth-scroll", handleProgrammaticScroll);
      smoothScrollRef.current = null;
    };
  }, []);

  useEffect(() => {
    const shouldReturnToProjects =
      window.location.hash === "#projects" || window.sessionStorage.getItem("portfolio:returnToProjects") === "true";

    if (!shouldReturnToProjects) return undefined;

    window.sessionStorage.removeItem("portfolio:returnToProjects");

    let timeoutId = 0;
    let frameId = 0;

    const moveToProjects = () => {
      const target = document.querySelector("#projects");
      if (!target) return;

      if (smoothScrollRef.current?.scrollTo) {
        smoothScrollRef.current.scrollTo(target, { immediate: true, duration: 0 });
      } else {
        window.scrollTo({ top: target.offsetTop, behavior: "instant" });
      }

      ScrollTrigger.refresh();
    };

    frameId = window.requestAnimationFrame(() => {
      timeoutId = window.setTimeout(moveToProjects, 80);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    let frameId = 0;

    const updateState = () => {
      const offset = window.innerHeight * 0.38;
      const about = document.querySelector("#about");
      const contact = document.querySelector("#contact");
      const aboutRect = about?.getBoundingClientRect();
      const contactRect = contact?.getBoundingClientRect();

      if (contactRect && contactRect.top <= offset) {
        setActiveHref("#contact");
      } else if (aboutRect && aboutRect.top <= offset) {
        setActiveHref("#about");
      } else {
        setActiveHref("#projects");
      }

    };

    const requestUpdate = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateState);
    };

    updateState();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const activeLink = document.querySelector(`.navMenu a[href="${activeHref}"]`);
      const nav = document.querySelector(".navMenu");
      if (!activeLink || !nav) {
        setIndicatorStyle({ opacity: 0 });
        return;
      }

      const linkRect = activeLink.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      setIndicatorStyle({
        opacity: 1,
        transform: `translate3d(${Math.round(linkRect.left - navRect.left - 16)}px, ${Math.round(linkRect.top - navRect.top + linkRect.height / 2 - 3)}px, 0)`,
      });
    };

    updateIndicator();
    document.fonts?.ready?.then(updateIndicator);
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeHref]);

  useEffect(() => {
    const supportsCursor = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!supportsCursor) return undefined;

    const cursor = document.querySelector(".customCursor");
    if (!cursor) return undefined;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let currentX = x;
    let currentY = y;
    let frameId = 0;

    document.body.classList.add("hasCustomCursor");

    const render = () => {
      currentX += (x - currentX) * 0.09;
      currentY += (y - currentY) * 0.09;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      if (Math.abs(x - currentX) > 0.1 || Math.abs(y - currentY) > 0.1) {
        frameId = window.requestAnimationFrame(render);
      } else {
        frameId = 0;
      }
    };

    const handlePointerMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      cursor.classList.add("isVisible");
      const interactive = event.target.closest?.("a, button, .selectedWorkCard, .emailLine, .contactLinkedin, .navMenu a");
      cursor.classList.toggle("isInteractive", Boolean(interactive));
      if (!frameId) frameId = window.requestAnimationFrame(render);
    };

    const handlePointerLeave = () => {
      cursor.classList.remove("isVisible");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.classList.remove("hasCustomCursor");
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  const handleNavigate = useCallback((event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    smoothScrollRef.current?.scrollTo(target, { duration: 1.15 }) ?? target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <>
      <GlobalNavigation activeHref={activeHref} indicatorStyle={indicatorStyle} onNavigate={handleNavigate} />
      <main>
        <Hero locale={locale} />
        <SelectedWork locale={locale} />
        <AboutIntro locale={locale} />
        <Profile locale={locale} />
        <Journey locale={locale} />
        <WhatIBring locale={locale} />
        <Contact locale={locale} />
        <SectionSheetTransitions />
      </main>
      <CustomCursor />
    </>
  );
}

function App() {
  if (["/projects/fresheye", "/zh/projects/fresheye"].includes(window.location.pathname.replace(/\/$/, ""))) {
    return <FreshEyeCaseStudy locale={window.location.pathname.startsWith("/zh/") ? "zh" : "en"} />;
  }

  if (["/projects/monash-engage", "/zh/projects/monash-engage"].includes(window.location.pathname.replace(/\/$/, ""))) {
    return <EngageCaseStudy locale={window.location.pathname.startsWith("/zh/") ? "zh" : "en"} />;
  }

  if (["/projects/moha", "/zh/projects/moha"].includes(window.location.pathname.replace(/\/$/, ""))) {
    return <MohaCaseStudy locale={window.location.pathname.startsWith("/zh/") ? "zh" : "en"} />;
  }

  if (["/projects/cloudmate", "/zh/projects/cloudmate"].includes(window.location.pathname.replace(/\/$/, ""))) {
    return <CloudMateCaseStudy locale={window.location.pathname.startsWith("/zh/") ? "zh" : "en"} />;
  }

  return <PortfolioHome locale={window.location.pathname === "/zh" || window.location.pathname === "/zh/" ? "zh" : "en"} />;
}

createRoot(document.getElementById("root")).render(<App />);
