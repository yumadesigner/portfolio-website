import React, { useState } from "react";
import { Check, Copy, X } from "lucide-react";

const cloudMateSections = [
  {
    src: "/assets/case-studies/cloudmate/hero.png",
    alt: "CloudMate case study hero and project overview",
    width: 6048,
    height: 10604,
  },
  {
    src: "/assets/case-studies/cloudmate/section-1.png",
    alt: "CloudMate typography, colour, and product family",
    width: 6048,
    height: 20728,
  },
  {
    src: "/assets/case-studies/cloudmate/section-2.png",
    alt: "CloudMate mobile experience, character feedback, and project conclusion",
    width: 6048,
    height: 26888,
  },
];

export function CloudMateCaseStudy() {
  const [emailCopied, setEmailCopied] = useState(false);

  const closeCaseStudy = () => {
    window.sessionStorage.setItem("portfolio:returnToProjects", "true");
    window.location.assign("/#projects");
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText("mayu24596@gmail.com");
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1400);
  };

  return (
    <main className="caseStudyOverlay caseStudyCloudMate">
      <div className="caseStudyPanel" role="dialog" aria-modal="true" aria-label="CloudMate case study">
        <button
          className="caseStudyClose"
          type="button"
          onClick={closeCaseStudy}
          aria-label="Close CloudMate case study"
        >
          <X aria-hidden="true" size={15} strokeWidth={1.8} />
        </button>
        <div className="caseStudyCanvas cloudMateSegmentCanvas">
          {cloudMateSections.map((section, index) => (
            <section
              className="cloudMateSegment"
              aria-label={section.alt}
              key={section.src}
            >
              <img
                src={section.src}
                alt={section.alt}
                width={section.width}
                height={section.height}
                decoding="async"
                loading={index === 0 ? "eager" : "lazy"}
              />
              {index === 2 ? (
                <button
                  className="cloudMateEmailCopy"
                  type="button"
                  onClick={copyEmail}
                  aria-label={emailCopied ? "Email copied" : "Copy email address"}
                  title={emailCopied ? "Copied" : "Copy email"}
                >
                  {emailCopied ? (
                    <Check aria-hidden="true" />
                  ) : (
                    <Copy aria-hidden="true" />
                  )}
                </button>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
