import React, { useEffect } from "react";
import { X } from "lucide-react";

const caseStudyFrames = [
  {
    id: "hero",
    label: "FreshEye hero",
    backgroundSrc: "/assets/case-studies/fresheye/hero-background-web.jpg",
    textSrc: "/assets/case-studies/fresheye/hero-text.png",
  },
  {
    id: "body",
    src: "/assets/case-studies/fresheye/fresheye-final-page-web.jpg",
    label: "FreshEye case study content",
    glowOverlays: [
      { id: "goal-list", className: "productGoalGlow productGoalGlow--list" },
      { id: "goal-empty", className: "productGoalGlow productGoalGlow--empty" },
      { id: "target-hidden", className: "productGoalGlow targetSegmentGlow targetSegmentGlow--hidden" },
      { id: "target-priority", className: "productGoalGlow targetSegmentGlow targetSegmentGlow--priority" },
      { id: "target-friction", className: "productGoalGlow targetSegmentGlow targetSegmentGlow--friction" },
      { id: "decision-fridge", className: "productGoalGlow keyDecisionGlow keyDecisionGlow--fridge" },
      { id: "decision-expiry", className: "productGoalGlow keyDecisionGlow keyDecisionGlow--expiry" },
      { id: "decision-meal", className: "productGoalGlow keyDecisionGlow keyDecisionGlow--meal" },
      { id: "future-inventory", className: "productGoalGlow futureDirectionGlow futureDirectionGlow--inventory" },
      { id: "future-collaboration", className: "productGoalGlow futureDirectionGlow futureDirectionGlow--collaboration" },
      { id: "future-integration", className: "productGoalGlow futureDirectionGlow futureDirectionGlow--integration" },
    ],
    goalTextOverlay: true,
    targetCardsOverlay: true,
    keyDecisionCardsOverlay: true,
    futureCardsOverlay: true,
    videoOverlay: {
      src: "/assets/case-studies/fresheye/product-goal-video.mp4",
      label: "Product Goal interface video",
    },
  },
];

const chineseTextLayers = [
  { id: "goal", src: "goal-text.png", alt: "01 提升食材感知；02 降低决策负担；03 促进食材及时使用" },
  { id: "target", src: "target-text.png", alt: "隐藏的库存：食材放进冰箱后，很容易被遗忘。优先级不明确：用户不清楚应该先使用哪些食材。决策阻力：决定做什么菜需要花费额外的精力。" },
  { id: "decision", src: "decision-text.png", alt: "以冰箱为核心，而非 App；优先关注保质期，而非库存列表；提供最佳方案，而非无限选择。" },
  { id: "future", src: "future-text.png", alt: "智能冰箱中心；情境感知智能；可扩展的厨房生态系统。" },
];

function CaseStudyFrame({ frame, isZh }) {
  return (
    <section className={`caseStudyFrame caseStudyFrame--${frame.id}`} aria-label={frame.label} id={`fresheye-${frame.id}`}>
      {isZh && frame.id === "hero" ? (
        <img src="/assets/case-studies/fresheye/zh/hero.jpg" alt="FreshEye：AI 智能厨房决策系统，从食材库存到智能膳食引导。" width="3024" height="1620" decoding="async" fetchPriority="high" />
      ) : frame.backgroundSrc ? (
        <>
          <img
            className="caseStudyHeroBackground"
            src={frame.backgroundSrc}
            alt=""
            decoding="async"
          />
          <img
            className="caseStudyHeroText"
            src={frame.textSrc}
            alt="FreshEye — AI Smart Kitchen Decision System. From fridge inventory to guided meals."
            decoding="async"
          />
          <h1 className="caseStudyHeroTitle" aria-label="FreshEye">
            <span>Fresh</span><span>Eye</span>
          </h1>
        </>
      ) : (
        <img src={isZh ? "/assets/case-studies/fresheye/zh/body.jpg" : frame.src} alt={isZh ? "FreshEye 项目概述、产品目标、目标市场、交互流程、设计决策与未来方向" : frame.label} width="2806" height="32768" decoding="async" loading="lazy" />
      )}
      {frame.glowOverlays?.map((overlay) => (
        <span className={overlay.className} aria-hidden="true" key={overlay.id}>
          <span className="productGoalGlowSmoke productGoalGlowSmoke--mist" />
          <span className="productGoalGlowSmoke productGoalGlowSmoke--streak" />
        </span>
      ))}
      {frame.goalTextOverlay && !isZh ? (
        <div className="productGoalTextOverlay" aria-hidden="true">
          <p><strong>01</strong><span>Increase ingredient awareness</span></p>
          <p><strong>02</strong><span>Reduce decision friction</span></p>
          <p><strong>03</strong><span>Encourage timely food usage</span></p>
        </div>
      ) : null}
      {frame.targetCardsOverlay && !isZh ? (
        <div className="targetSegmentTextOverlay" aria-hidden="true">
          <article className="targetSegmentTextCard targetSegmentTextCard--hidden">
            <h3>Hidden Inventory</h3>
            <p>Food disappears from attention after being stored.</p>
          </article>
          <article className="targetSegmentTextCard targetSegmentTextCard--priority">
            <h3>Unclear Priority</h3>
            <p>Users are unsure what should be used first.</p>
          </article>
          <article className="targetSegmentTextCard targetSegmentTextCard--friction">
            <h3>Decision Friction</h3>
            <p>Deciding what to cook takes extra effort.</p>
          </article>
        </div>
      ) : null}
      {frame.keyDecisionCardsOverlay && !isZh ? (
        <div className="keyDecisionTextOverlay" aria-hidden="true">
          <article className="keyDecisionTextCard keyDecisionTextCard--fridge">
            <h3>Fridge-first,<br />not app-first</h3>
            <p>Cooking decisions start at the<br />fridge, so the primary experience<br />lives on the fridge display.</p>
          </article>
          <article className="keyDecisionTextCard keyDecisionTextCard--expiry">
            <h3>Expiry-first,<br />not list-first</h3>
            <p>Freshness and urgency are prioritised<br />over static inventory<br />lists.</p>
          </article>
          <article className="keyDecisionTextCard keyDecisionTextCard--meal">
            <h3>One best meal,<br />not endless choices</h3>
            <p>Recommend one best-fit meal<br />instead of overwhelming users with<br />endless recipes.</p>
          </article>
        </div>
      ) : null}
      {frame.futureCardsOverlay && !isZh ? (
        <div className="futureDirectionTextOverlay" aria-hidden="true">
          <article className="futureDirectionTextCard futureDirectionTextCard--inventory">
            <h3>Smart Inventory<br />Detection</h3>
            <p>Automatically recognise and update<br />ingredients using computer vision,<br />barcode scanning, or digital receipts.</p>
          </article>
          <article className="futureDirectionTextCard futureDirectionTextCard--collaboration">
            <h3>Household Collaboration</h3>
            <p>Enable shared inventory management,<br />shopping coordination, and meal<br />planning for families and housemates.</p>
          </article>
          <article className="futureDirectionTextCard futureDirectionTextCard--integration">
            <h3>Connected Appliance<br />Integration</h3>
            <p>Connect FreshEye with smart ovens,<br />voice assistants, and kitchen devices<br />to create a more seamless cooking<br />experience.</p>
          </article>
        </div>
      ) : null}
      {isZh && frame.id === "body" ? chineseTextLayers.map((layer) => (
        <img
          className={`freshEyeZhText freshEyeZhText--${layer.id}`}
          id={`fresheye-${layer.id}`}
          src={`/assets/case-studies/fresheye/zh/${layer.src}`}
          alt={layer.alt}
          decoding="async"
          loading="eager"
          key={layer.id}
        />
      )) : null}
      {frame.videoOverlay ? (
        <video
          className="productGoalVideoOverlay"
          aria-label={frame.videoOverlay.label}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source src={frame.videoOverlay.src} type="video/mp4" />
        </video>
      ) : null}
      {frame.id === "body" ? (
        <a
          className="nextProjectHotspot nextProjectHotspot--freshEye"
          id="next-project"
          href={isZh ? "/zh/projects/moha" : "/projects/moha"}
          aria-label={isZh ? "下一个项目：MOHA" : "Explore next project: MOHA"}
        />
      ) : null}
    </section>
  );
}

export function FreshEyeCaseStudy({ locale = "en" }) {
  const isZh = locale === "zh";
  useEffect(() => {
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    return () => { document.documentElement.lang = "en"; };
  }, [isZh]);
  const closeCaseStudy = () => {
    window.sessionStorage.setItem("portfolio:returnToProjects", "true");
    window.location.assign(isZh ? "/zh#projects" : "/#projects");
  };

  return (
    <main className={`caseStudyOverlay caseStudyFreshEye${isZh ? " caseStudyFreshEyeZh" : ""}`} lang={isZh ? "zh-CN" : "en"} translate="no">
      <div className="caseStudyPanel" role="dialog" aria-modal="true" aria-label={isZh ? "FreshEye 项目案例" : "FreshEye case study"}>
        <div className="caseStudyToolbar">
          <nav className="caseStudyLanguageSwitch" aria-label={isZh ? "选择语言" : "Language selection"}>
            <a href="/projects/fresheye" lang="en" aria-current={!isZh ? "page" : undefined}>EN</a>
            <span aria-hidden="true">/</span>
            <a href="/zh/projects/fresheye" lang="zh-CN" aria-current={isZh ? "page" : undefined}>中文</a>
          </nav>
          <button className="caseStudyClose" type="button" onClick={closeCaseStudy} aria-label={isZh ? "关闭项目，返回中文主页" : "Close FreshEye case study"}>
            <X aria-hidden="true" size={15} strokeWidth={1.8} />
          </button>
        </div>
        <div className="caseStudyCanvas">
          {caseStudyFrames.map((frame) => (
            <CaseStudyFrame frame={frame} isZh={isZh} key={frame.id} />
          ))}
        </div>
      </div>
    </main>
  );
}
