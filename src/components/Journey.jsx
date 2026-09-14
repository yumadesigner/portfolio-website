import React, { useRef } from "react";
import { journeyRows } from "../data";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";
import { useSectionReveal } from "../hooks/useSectionReveal";

export function Journey({ locale = "en" }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="journeySection" id="journey" ref={sectionRef} translate="no">
      <Container className="journeyGrid">
        <div className="journeyIntro">
          <SectionLabel variant="brace" data-reveal="label" data-reveal-delay="0">{locale === "zh" ? "关于我" : "About"}</SectionLabel>
          <h2 data-reveal="title" data-reveal-delay="140">{locale === "zh" ? "我的经历" : "My Journey"}</h2>
          <p className={locale === "zh" ? "zhCopy" : undefined} data-reveal="copy" data-reveal-delay="600">
            {locale === "zh"
              ? "每一段经历都塑造了我如今设计方式的不同侧面——从视觉执行与产品开发，到跨职能协作与交互设计。它们共同构成了我打造数字产品的方法基础。"
              : "Every role has shaped a different part of how I design today—from visual execution and product development to cross-functional collaboration and interaction design. Together, they form the foundation of my approach to building digital products."}
          </p>
        </div>

        <div className={`journeyTable${locale === "zh" ? " zhCopy" : ""}`} aria-label={locale === "zh" ? "个人经历" : "My journey table"} data-reveal="table" data-reveal-delay="480">
          <div className="journeyTableHeader" data-reveal="row" data-reveal-delay="760">
            <span>{locale === "zh" ? "专业领域" : "Focus"}</span>
            <span>{locale === "zh" ? "经历" : "Experience"}</span>
            <span>{locale === "zh" ? "年份" : "Years"}</span>
          </div>
          {journeyRows.map((row, index) => (
            <div className="journeyRow" data-reveal="row" data-reveal-delay={930 + index * 155} key={`${row.focus}-${row.experience}`}>
              <span>{locale === "zh" ? row.focusZh : row.focus}</span>
              <strong>{locale === "zh" ? row.experienceZh : row.experience}</strong>
              <span>{row.years}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
