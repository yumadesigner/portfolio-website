import React, { useEffect } from "react";
import { X } from "lucide-react";

const engageSections = [
  { src: "/assets/case-studies/ingage/hero.jpg", alt: "Engage+ hero", width: 2806, height: 1822 },
  { src: "/assets/case-studies/ingage/section-1-web.jpg", alt: "Engage+ overview and product strategy", width: 3024, height: 10380 },
  { src: "/assets/case-studies/ingage/section-2-web.jpg", alt: "Engage+ live class experience", width: 3024, height: 14958 },
  { src: "/assets/case-studies/ingage/section-3-web.jpg", alt: "Engage+ forum experience", width: 3024, height: 7802 },
  { src: "/assets/case-studies/ingage/section-4-web.jpg", alt: "Engage+ design system", width: 3024, height: 10340 },
  { src: "/assets/case-studies/ingage/section-5-web.jpg", alt: "Engage+ validation and reflection", width: 3024, height: 6978 },
];

const engageSectionsZh = [
  { src: "/assets/case-studies/ingage/zh/Hero.jpg", alt: "Engage+ 高等教育学习参与平台", width: 3024, height: 1964 },
  { src: "/assets/case-studies/ingage/zh/64.jpg", alt: "项目概述、设计挑战与产品策略", width: 3024, height: 12322 },
  { src: "/assets/case-studies/ingage/zh/63.jpg", alt: "Live Class：轻量课堂互动、持续学习支持与教学响应", width: 3024, height: 14958 },
  { src: "/assets/case-studies/ingage/zh/62.jpg", alt: "Forum：结构化参与、连续讨论与教师定向跟进", width: 3024, height: 7802 },
  { src: "/assets/case-studies/ingage/zh/61.jpg", alt: "学习生态、字体色彩与设计原则", width: 3024, height: 10340 },
  { src: "/assets/case-studies/ingage/zh/60.jpg", alt: "核心体验验证、项目反思与下一阶段", width: 3024, height: 6978 },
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

export function EngageCaseStudy({ locale = "en" }) {
  const isZh = locale === "zh";
  const sections = isZh ? engageSectionsZh : engageSections;

  useEffect(() => {
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    return () => { document.documentElement.lang = "en"; };
  }, [isZh]);
  const closeCaseStudy = () => {
    window.sessionStorage.setItem("portfolio:returnToProjects", "true");
    window.location.assign(isZh ? "/zh#projects" : "/#projects");
  };

  return (
    <main className="caseStudyOverlay caseStudyEngage" lang={isZh ? "zh-CN" : "en"} translate="no">
      <div className="caseStudyPanel" role="dialog" aria-modal="true" aria-label={isZh ? "Engage+ 项目案例" : "Engage+ case study"}>
        <div className="caseStudyToolbar">
          <nav className="caseStudyLanguageSwitch" aria-label={isZh ? "选择语言" : "Language selection"}>
            <a href="/projects/monash-engage" lang="en" aria-current={!isZh ? "page" : undefined}>EN</a>
            <span aria-hidden="true">/</span>
            <a href="/zh/projects/monash-engage" lang="zh-CN" aria-current={isZh ? "page" : undefined}>中文</a>
          </nav>
          <button className="caseStudyClose" type="button" onClick={closeCaseStudy} aria-label={isZh ? "关闭项目，返回中文主页" : "Close Engage+ case study"}>
            <X aria-hidden="true" size={15} strokeWidth={1.8} />
          </button>
        </div>
        <div className="caseStudyCanvas engageSegmentCanvas">
          {sections.map((section, index) => (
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
              {index === 1 && !isZh ? <SectionOneCleanup /> : null}
              {index === 4 ? <EcosystemLoop /> : null}
              {index === 4 && !isZh ? <TypographySampleFix /> : null}
              {index === 4 && !isZh ? <ColorOverlay /> : null}
              {index === sections.length - 1 ? (
                <a
                  className="nextProjectHotspot nextProjectHotspot--engage"
                  id="next-project"
                  href={isZh ? "/zh/projects/fresheye" : "/projects/fresheye"}
                  aria-label={isZh ? "下一个项目：FreshEye" : "Explore next project: FreshEye"}
                />
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
