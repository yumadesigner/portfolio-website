import React from "react";
import { X } from "lucide-react";

const caseStudyFrames = [
  {
    id: "hero",
    label: "FreshEye hero",
    backgroundSrc: "/assets/case-studies/fresheye/hero-background.png",
    textSrc: "/assets/case-studies/fresheye/hero-text.png",
  },
  {
    id: "body",
    src: "/assets/case-studies/fresheye/fresheye-final-page.png",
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

function CaseStudyFrame({ frame }) {
  return (
    <section className={`caseStudyFrame caseStudyFrame--${frame.id}`} aria-label={frame.label}>
      {frame.backgroundSrc ? (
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
        <img src={frame.src} alt={frame.label} decoding="async" loading="lazy" />
      )}
      {frame.glowOverlays?.map((overlay) => (
        <span className={overlay.className} aria-hidden="true" key={overlay.id}>
          <span className="productGoalGlowSmoke productGoalGlowSmoke--mist" />
          <span className="productGoalGlowSmoke productGoalGlowSmoke--streak" />
        </span>
      ))}
      {frame.goalTextOverlay ? (
        <div className="productGoalTextOverlay" aria-hidden="true">
          <p><strong>01</strong><span>Increase ingredient awareness</span></p>
          <p><strong>02</strong><span>Reduce decision friction</span></p>
          <p><strong>03</strong><span>Encourage timely food usage</span></p>
        </div>
      ) : null}
      {frame.targetCardsOverlay ? (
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
      {frame.keyDecisionCardsOverlay ? (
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
      {frame.futureCardsOverlay ? (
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
          href="/projects/monash-engage"
          aria-label="Explore next project: Engage+"
        />
      ) : null}
    </section>
  );
}

export function FreshEyeCaseStudy() {
  const closeCaseStudy = () => {
    window.sessionStorage.setItem("portfolio:returnToProjects", "true");
    window.location.assign("/#projects");
  };

  return (
    <main className="caseStudyOverlay caseStudyFreshEye">
      <div className="caseStudyPanel" role="dialog" aria-modal="true" aria-label="FreshEye case study">
        <button className="caseStudyClose" type="button" onClick={closeCaseStudy} aria-label="Close FreshEye case study">
          <X aria-hidden="true" size={15} strokeWidth={1.8} />
        </button>
        <div className="caseStudyCanvas">
          {caseStudyFrames.map((frame) => (
            <CaseStudyFrame frame={frame} key={frame.id} />
          ))}
        </div>
      </div>
    </main>
  );
}
