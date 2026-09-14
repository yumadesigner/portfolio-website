import React, { useRef } from "react";
import { bringItems } from "../data";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";
import { useSectionReveal } from "../hooks/useSectionReveal";

export function WhatIBring({ locale = "en" }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="bringSection" id="skills" ref={sectionRef}>
      <Container className="bringGrid">
        <div className="bringIntro">
          <SectionLabel variant="brace" data-reveal="label" data-reveal-delay="0">About</SectionLabel>
          <h2 data-reveal="title" data-reveal-delay="140">What I Bring</h2>
          <p className={locale === "zh" ? "zhCopy" : undefined} data-reveal="copy" data-reveal-delay="620">
            {locale === "zh"
              ? "这些是我带给每个产品团队的核心能力，源于跨领域的设计经验与真实项目中的协作实践。"
              : "The core strengths I bring to every product team, shaped through multidisciplinary design experience and real-world collaboration."}
          </p>
        </div>

        <div className="bringCards">
          {bringItems.map((item) => (
            <article className="bringCard" data-reveal="card" data-reveal-delay={360 + (Number(item.number) - 1) * 185} key={item.title}>
              <span>{item.number}</span>
              <p className={locale === "zh" ? "zhCopy" : undefined}>{locale === "zh" ? item.textZh : item.text}</p>
              <h3 translate="no">{locale === "zh" ? item.titleZh : item.title}</h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
