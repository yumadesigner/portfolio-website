import React from "react";
import { X } from "lucide-react";

const mohaSections = [
  {
    src: "/assets/case-studies/moha/hero-web.webp",
    alt: "MOHA case study hero",
    width: 2240,
    height: 1246,
  },
  {
    src: "/assets/case-studies/moha/section-1-web.webp",
    alt: "MOHA overview, challenge, and design approach",
    width: 6048,
    height: 7620,
  },
  {
    src: "/assets/case-studies/moha/section-2-web.webp",
    alt: "MOHA exhibition, artwork discovery, and collection experience",
    width: 6048,
    height: 27736,
  },
  {
    src: "/assets/case-studies/moha/section-3-web.webp",
    alt: "MOHA visual language, design refinement, and takeaways",
    width: 6048,
    height: 16548,
  },
];

export function MohaCaseStudy() {
  const closeCaseStudy = () => {
    window.sessionStorage.setItem("portfolio:returnToProjects", "true");
    window.location.assign("/#projects");
  };

  return (
    <main className="caseStudyOverlay caseStudyMoha">
      <div className="caseStudyPanel" role="dialog" aria-modal="true" aria-label="MOHA case study">
        <button className="caseStudyClose" type="button" onClick={closeCaseStudy} aria-label="Close MOHA case study">
          <X aria-hidden="true" size={15} strokeWidth={1.8} />
        </button>
        <div className="caseStudyCanvas mohaSegmentCanvas">
          {mohaSections.map((section, index) => (
            <section className="mohaSegment" aria-label={section.alt} key={section.src}>
              <img
                src={section.src}
                alt={section.alt}
                width={section.width}
                height={section.height}
                decoding="async"
                loading={index === 0 ? "eager" : "lazy"}
              />
              {index === mohaSections.length - 1 ? (
                <a
                  className="nextProjectHotspot nextProjectHotspot--moha"
                  href="/projects/cloudmate"
                  aria-label="Explore next project: CloudMate"
                />
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
