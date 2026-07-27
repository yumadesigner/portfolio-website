import React, { useRef } from "react";
import { journeyRows } from "../data";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";
import { useSectionReveal } from "../hooks/useSectionReveal";

export function Journey() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="journeySection" id="journey" ref={sectionRef}>
      <Container className="journeyGrid">
        <div className="journeyIntro">
          <SectionLabel variant="brace" data-reveal="label" data-reveal-delay="0">About</SectionLabel>
          <h2 data-reveal="title" data-reveal-delay="140">My Journey</h2>
          <p data-reveal="copy" data-reveal-delay="600">
            Every role has shaped a different part of how I design today—from visual execution and product development to
            cross-functional collaboration and interaction design. Together, they form the foundation of my approach to building digital
            products.
          </p>
        </div>

        <div className="journeyTable" aria-label="My journey table" data-reveal="table" data-reveal-delay="480">
          <div className="journeyTableHeader" data-reveal="row" data-reveal-delay="760">
            <span>Focus</span>
            <span>Experience</span>
            <span>Years</span>
          </div>
          {journeyRows.map((row, index) => (
            <div className="journeyRow" data-reveal="row" data-reveal-delay={930 + index * 155} key={`${row.focus}-${row.experience}`}>
              <span>{row.focus}</span>
              <strong>{row.experience}</strong>
              <span>{row.years}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
