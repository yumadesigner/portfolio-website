import React, { useRef } from "react";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";
import { useSectionReveal } from "../hooks/useSectionReveal";

export function Profile({ locale = "en" }) {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="profileSection" id="profile" ref={sectionRef}>
      <Container className="profileGrid">
        <div className="profileCopy">
          <SectionLabel variant="brace" data-reveal="label" data-reveal-delay="0">Profile</SectionLabel>
          <h2 className={locale === "zh" ? "zhCopy" : undefined} data-reveal="title" data-reveal-delay="140">
            {locale === "zh"
              ? "我将用户洞察、产品判断与设计执行连接起来，在真实场景中识别关键问题，并推动想法转化为可落地的产品方案。"
              : "I connect user insight, product strategy, and design execution to identify key problems in real-world contexts and turn ideas into viable product solutions."}
          </h2>
        </div>
        <p className={`profileSummary${locale === "zh" ? " zhCopy" : ""}`} data-reveal="copy" data-reveal-delay="620">
          {locale === "zh"
            ? "我的经验涵盖产品设计、视觉设计、用户研究与跨职能协作。面对不同项目，我坚持以同理心理解需求，以清晰沟通凝聚团队，并通过持续迭代完善体验。"
            : "My experience spans product design, visual design, user research, and cross-functional collaboration. I approach each project with empathy, align teams through clear communication, and refine experiences through continuous iteration."}
        </p>
        <figure className="profileImage" data-reveal="image" data-reveal-delay="360">
          <img src="/assets/figma/profile-photo-optimized.jpg" alt="Yuma Ma portrait" loading="lazy" decoding="async" />
        </figure>
      </Container>
    </section>
  );
}
