import React, { useRef } from "react";
import { projects } from "../data";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";
import { useSectionReveal } from "../hooks/useSectionReveal";

export function SelectedWork({ locale = "en" }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);
  const sliderRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const startDrag = (event) => {
    const slider = sliderRef.current;
    if (!slider) return;
    dragState.current = {
      active: true,
      startX: event.pageX - slider.offsetLeft,
      scrollLeft: slider.scrollLeft,
      moved: false,
    };
    slider.classList.add("isDragging");
  };

  const moveDrag = (event) => {
    const slider = sliderRef.current;
    if (!slider || !dragState.current.active) return;
    event.preventDefault();
    const x = event.pageX - slider.offsetLeft;
    const distance = (x - dragState.current.startX) * 1.1;
    if (Math.abs(distance) > 6) {
      dragState.current.moved = true;
    }
    slider.scrollLeft = dragState.current.scrollLeft - distance;
  };

  const stopDrag = () => {
    const slider = sliderRef.current;
    dragState.current.active = false;
    slider?.classList.remove("isDragging");
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 0);
  };

  const handleCardClick = (event) => {
    if (dragState.current.moved) {
      event.preventDefault();
    }
  };

  const handleCardMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    card.style.setProperty("--project-parallax-x", `${x.toFixed(2)}px`);
    card.style.setProperty("--project-parallax-y", `${y.toFixed(2)}px`);
  };

  const resetCardMove = (event) => {
    event.currentTarget.style.setProperty("--project-parallax-x", "0px");
    event.currentTarget.style.setProperty("--project-parallax-y", "0px");
  };

  return (
    <section className="selectedWorkSection" id="projects" ref={sectionRef}>
      <div className="selectedWorkShell">
      <Container className="selectedWorkHeader" data-reveal="label" data-reveal-delay="0">
        <SectionLabel>selected work</SectionLabel>
      </Container>

      <div
        className="selectedWorkScroller"
        ref={sliderRef}
        onMouseDown={startDrag}
        onMouseMove={moveDrag}
        onMouseLeave={stopDrag}
        onMouseUp={stopDrag}
        role="list"
        aria-label="Selected work case studies"
      >
        {projects.map((project) => (
          <a
            className="selectedWorkCard"
            data-reveal="card"
            data-reveal-delay={260 + (Number(project.number) - 1) * 150}
            href={locale === "zh" && project.hrefZh ? project.hrefZh : project.href}
            key={project.title}
            role="listitem"
            onClick={handleCardClick}
            onMouseMove={handleCardMove}
            onMouseLeave={resetCardMove}
          >
            <div className="selectedWorkImage">
              <img src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" draggable="false" />
              <span className="selectedWorkArrow" aria-hidden="true" />
            </div>
            <div className="selectedWorkMeta">
              <div className="selectedWorkTitleLine">
                <span className="selectedWorkNumber">{project.number}</span>
                <h3 translate="no" lang="en" className="notranslate">{project.title}</h3>
              </div>
              <span>{project.category}</span>
              <p className={locale === "zh" ? "zhCopy" : undefined}>{locale === "zh" ? project.summaryZh : project.summary}</p>
            </div>
          </a>
        ))}
      </div>
      </div>
    </section>
  );
}
