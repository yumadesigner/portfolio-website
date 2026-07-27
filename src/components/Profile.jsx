import React, { useRef } from "react";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";
import { useSectionReveal } from "../hooks/useSectionReveal";

export function Profile() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section className="profileSection" id="profile" ref={sectionRef}>
      <Container className="profileGrid">
        <div className="profileCopy">
          <SectionLabel variant="brace" data-reveal="label" data-reveal-delay="0">Profile</SectionLabel>
          <h2 data-reveal="title" data-reveal-delay="140">
            I bring together product thinking, visual design, and real-world problem solving to create products people naturally
            understand and enjoy using.
          </h2>
        </div>
        <p className="profileSummary" data-reveal="copy" data-reveal-delay="620">
          My background spans product design, visual design, user research, and cross-functional collaboration. Rather than following a
          fixed process, I adapt my approach to every product—balancing user needs, business goals, and thoughtful execution.
        </p>
        <figure className="profileImage" data-reveal="image" data-reveal-delay="360">
          <img src="/assets/figma/profile-photo-optimized.jpg" alt="Yuma Ma portrait" loading="lazy" decoding="async" />
        </figure>
      </Container>
    </section>
  );
}
