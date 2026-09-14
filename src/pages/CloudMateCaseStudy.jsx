import React, { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";

const cloudMateSections = [
  {
    src: "/assets/case-studies/cloudmate/hero-web.jpg",
    alt: "CloudMate case study hero and project overview",
    width: 3024,
    height: 5302,
  },
  {
    src: "/assets/case-studies/cloudmate/section-1-web.jpg",
    alt: "CloudMate typography, colour, and product family",
    width: 3024,
    height: 10364,
  },
  {
    src: "/assets/case-studies/cloudmate/section-2-web.jpg",
    alt: "CloudMate mobile experience, character feedback, and project conclusion",
    width: 3024,
    height: 13444,
  },
];

const cloudMateSectionsZh = [
  { src: "/assets/case-studies/cloudmate/zh/Hero.jpg", alt: "CloudMate：天气与计时应用系列、项目概述", width: 3024, height: 5302 },
  { src: "/assets/case-studies/cloudmate/zh/68.jpg", alt: "字体、色彩、产品系列与欢迎体验", width: 3024, height: 10364 },
  { src: "/assets/case-studies/cloudmate/zh/69.jpg", alt: "天气与计时体验、角色反馈、设计总结与联系方式", width: 3024, height: 14232 },
];

export function CloudMateCaseStudy({ locale = "en" }) {
  const isZh = locale === "zh";
  const sections = isZh ? cloudMateSectionsZh : cloudMateSections;
  useEffect(() => {
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    return () => { document.documentElement.lang = "en"; };
  }, [isZh]);
  const [emailCopied, setEmailCopied] = useState(false);

  const closeCaseStudy = () => {
    window.sessionStorage.setItem("portfolio:returnToProjects", "true");
    window.location.assign(isZh ? "/zh#projects" : "/#projects");
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(isZh ? "362083256@qq.com" : "mayu24596@gmail.com");
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1400);
  };

  return (
    <main className="caseStudyOverlay caseStudyCloudMate" lang={isZh ? "zh-CN" : "en"} translate="no">
      <div className="caseStudyPanel" role="dialog" aria-modal="true" aria-label={isZh ? "CloudMate 项目案例" : "CloudMate case study"}>
        <div className="caseStudyToolbar">
          <nav className="caseStudyLanguageSwitch" aria-label={isZh ? "选择语言" : "Language selection"}>
            <a href="/projects/cloudmate" lang="en" aria-current={!isZh ? "page" : undefined}>EN</a>
            <span aria-hidden="true">/</span>
            <a href="/zh/projects/cloudmate" lang="zh-CN" aria-current={isZh ? "page" : undefined}>中文</a>
          </nav>
          <button className="caseStudyClose" type="button" onClick={closeCaseStudy} aria-label={isZh ? "关闭项目，返回中文主页" : "Close CloudMate case study"}>
            <X aria-hidden="true" size={15} strokeWidth={1.8} />
          </button>
        </div>
        <div className="caseStudyCanvas cloudMateSegmentCanvas">
          {sections.map((section, index) => (
            <section
              className="cloudMateSegment"
              id={`cloudmate-section-${index}`}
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
                  aria-label={emailCopied ? (isZh ? "邮箱已复制" : "Email copied") : (isZh ? "复制邮箱地址" : "Copy email address")}
                  title={emailCopied ? (isZh ? "已复制" : "Copied") : (isZh ? "复制邮箱" : "Copy email")}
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
