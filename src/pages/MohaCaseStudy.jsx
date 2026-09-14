import React, { useEffect } from "react";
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

const mohaSectionsZh = [
  { src: "/assets/case-studies/moha/zh/Hero.jpg", alt: "MOHA：象征与情感主题展览", width: 3024, height: 1682 },
  { src: "/assets/case-studies/moha/zh/67.jpg", alt: "项目概述、挑战、设计策略与核心用户流程", width: 3024, height: 6418 },
  { src: "/assets/case-studies/moha/zh/66.jpg?v=9e4292ca1c97", alt: "进入展览、发现艺术作品与文创选购体验", width: 3024, height: 15572 },
  { src: "/assets/case-studies/moha/zh/65.jpg", alt: "视觉语言、字体系统与可用性测试结果", width: 3024, height: 6368 },
];

export function MohaCaseStudy({ locale = "en" }) {
  const isZh = locale === "zh";
  const sections = isZh ? mohaSectionsZh : mohaSections;
  useEffect(() => {
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    return () => { document.documentElement.lang = "en"; };
  }, [isZh]);
  const closeCaseStudy = () => {
    window.sessionStorage.setItem("portfolio:returnToProjects", "true");
    window.location.assign(isZh ? "/zh#projects" : "/#projects");
  };

  return (
    <main className="caseStudyOverlay caseStudyMoha" lang={isZh ? "zh-CN" : "en"} translate="no">
      <div className="caseStudyPanel" role="dialog" aria-modal="true" aria-label={isZh ? "MOHA 项目案例" : "MOHA case study"}>
        <div className="caseStudyToolbar">
          <nav className="caseStudyLanguageSwitch" aria-label={isZh ? "选择语言" : "Language selection"}>
            <a href="/projects/moha" lang="en" aria-current={!isZh ? "page" : undefined}>EN</a>
            <span aria-hidden="true">/</span>
            <a href="/zh/projects/moha" lang="zh-CN" aria-current={isZh ? "page" : undefined}>中文</a>
          </nav>
          <button className="caseStudyClose" type="button" onClick={closeCaseStudy} aria-label={isZh ? "关闭项目，返回中文主页" : "Close MOHA case study"}>
            <X aria-hidden="true" size={15} strokeWidth={1.8} />
          </button>
        </div>
        <div className="caseStudyCanvas mohaSegmentCanvas">
          {sections.map((section, index) => (
            <section className="mohaSegment" aria-label={section.alt} key={section.src}>
              <img
                src={section.src}
                alt={section.alt}
                width={section.width}
                height={section.height}
                decoding="async"
                loading={index === 0 ? "eager" : "lazy"}
              />
              {index === sections.length - 1 ? (
                <a
                  className="nextProjectHotspot nextProjectHotspot--moha"
                  id="next-project"
                  href={isZh ? "/zh/projects/cloudmate" : "/projects/cloudmate"}
                  aria-label={isZh ? "下一个项目：CloudMate" : "Explore next project: CloudMate"}
                />
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
