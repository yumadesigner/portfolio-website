import React from "react";
import { X } from "lucide-react";

const engageSections = [
  { src: "/assets/case-studies/ingage/hero.jpg", alt: "Engage+ hero", width: 2806, height: 1822 },
  { src: "/assets/case-studies/ingage/section-1.png", alt: "Engage+ overview and product strategy", width: 6048, height: 20760 },
  { src: "/assets/case-studies/ingage/section-2.png", alt: "Engage+ live class experience", width: 6048, height: 29916 },
  { src: "/assets/case-studies/ingage/section-3.png", alt: "Engage+ forum experience", width: 6048, height: 15604 },
  { src: "/assets/case-studies/ingage/section-4.png", alt: "Engage+ design system", width: 6048, height: 20680 },
  { src: "/assets/case-studies/ingage/section-5.png", alt: "Engage+ validation and reflection", width: 6048, height: 13956 },
];

function TypographyOverlay() {
  return (
    <section className="engageTypographyOverlay" id="engage-typography" aria-label="Engage+ typography system">
      <div className="engageOverlayEyebrow">
        <span>Typeface</span>
        <span>Light</span>
        <span>Regular</span>
        <span>Medium</span>
        <span>Semi Bold</span>
        <span>Bold</span>
      </div>
      <div className="engageTypographyGrid">
        <div>
          <strong>Inter</strong>
          <p>Designed by Rasmus Andersson</p>
          <b>Google Fonts</b>
        </div>
        <div>
          <strong>Aa Bb Cc</strong>
          <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p>abcdefghijklmnopqrstuvwxyz</p>
          <p>1234567890</p>
        </div>
      </div>
    </section>
  );
}

function ColorOverlay() {
  return (
    <section className="engageColorOverlay" id="engage-colour" aria-label="Engage+ colour system">
      <img
        className="engageColorArtwork"
        src="/assets/case-studies/ingage/color-system-hd.png"
        alt="Engage+ colour system showing primary, text, background, and surface colours"
        width="1254"
        height="1254"
        decoding="async"
      />
    </section>
  );
}

function SectionOneCleanup() {
  return (
    <>
      <span className="engageSectionOneDotMask" aria-hidden="true" />
      <span className="engageSectionOneDotMask engageSectionOneDotMask--dark" aria-hidden="true" />
    </>
  );
}

function TypographySampleFix() {
  return (
    <div className="engageTypographySampleFix" aria-label="Inter typeface character sample">
      <span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
      <span>abcdefghijklmnopqrstuvwxyz</span>
      <span>1234567890</span>
    </div>
  );
}

const engageLoopColumns = [
  {
    images: ["left-1.png", "left-2.png", "left-3.png"],
    alt: "Engage+ analysis screens",
    direction: "down",
    height: 1089,
  },
  {
    images: ["center-1.png", "center-2.png", "center-3.png"],
    alt: "Engage+ student support screens",
    direction: "up",
    height: 1089,
  },
  {
    images: ["right-1.png", "right-2.png", "right-3.png"],
    alt: "Engage+ schedule screens",
    direction: "down",
    height: 1089,
  },
];

function EcosystemLoop() {
  return (
    <section className="engageEcosystemLoop" aria-label="Engage+ learning ecosystem interface gallery">
      {engageLoopColumns.map((column) => (
        <div className={`engageLoopColumn engageLoopColumn--${column.direction}`} key={column.alt}>
          <div className="engageLoopTrack">
            {[0, 1].map((copy) => (
              <div className="engageLoopGroup" aria-hidden={copy === 1 ? "true" : undefined} key={copy}>
                {column.images.map((image, imageIndex) => (
                  <img
                    src={`/assets/case-studies/ingage/loop-panels/${image}`}
                    alt={copy === 0 && imageIndex === 0 ? column.alt : ""}
                    width="1740"
                    height={column.height}
                    decoding="async"
                    key={image}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function ValidationOverlay() {
  return (
    <section className="engageValidationOverlay" id="engage-validation" aria-label="Engage+ usability validation">
      <div className="engageValidationRing">
        <span>Usability<br />Validation</span>
      </div>
      <div className="engageValidationMetrics">
        <article>
          <i className="isBlue" />
          <span>Navigation Clarity</span>
          <strong>91%</strong>
        </article>
        <article>
          <i className="isBlack" />
          <span>Classroom Interaction</span>
          <strong>94%</strong>
        </article>
        <article>
          <i className="isGrey" />
          <span>Educator Workflow</span>
          <strong>89%</strong>
        </article>
      </div>
    </section>
  );
}

export function EngageCaseStudy() {
  const closeCaseStudy = () => {
    window.sessionStorage.setItem("portfolio:returnToProjects", "true");
    window.location.assign("/#projects");
  };

  return (
    <main className="caseStudyOverlay caseStudyEngage">
      <div className="caseStudyPanel" role="dialog" aria-modal="true" aria-label="Engage+ case study">
        <button className="caseStudyClose" type="button" onClick={closeCaseStudy} aria-label="Close Engage+ case study">
          <X aria-hidden="true" size={15} strokeWidth={1.8} />
        </button>
        <div className="caseStudyCanvas engageSegmentCanvas">
          {engageSections.map((section, index) => (
            <section
              className={`engageSegment engageSegment--${index}`}
              id={`engage-section-${index}`}
              aria-label={section.alt}
              key={section.src}
            >
              <img
                src={section.src}
                alt={section.alt}
                decoding="async"
                width={section.width}
                height={section.height}
                loading={index === 0 ? "eager" : "lazy"}
              />
              {index === 1 ? <SectionOneCleanup /> : null}
              {index === 4 ? <EcosystemLoop /> : null}
              {index === 4 ? <TypographySampleFix /> : null}
              {index === 4 ? <ColorOverlay /> : null}
              {index === engageSections.length - 1 ? (
                <a
                  className="nextProjectHotspot nextProjectHotspot--engage"
                  href="/projects/moha"
                  aria-label="Explore next project: MOHA"
                />
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
