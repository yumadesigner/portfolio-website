import React, { useRef } from "react";
import { heroStripImages } from "../data";
import { Container } from "./Container";
import { useHeroTitleMotion } from "../hooks/useHeroTitleMotion";

const repeatedHeroImages = Array.from({ length: 3 }, (_, sequence) =>
  heroStripImages.map((image) => ({ ...image, key: `${sequence}-${image.src}` })),
).flat();

export function Hero({ locale = "en" }) {
  const sectionRef = useRef(null);
  const titleLineOneRef = useRef(null);
  const titleLineTwoRef = useRef(null);

  useHeroTitleMotion({
    sectionRef,
    titleLineOneRef,
    titleLineTwoRef,
  });

  return (
    <section className="heroSection" id="home" ref={sectionRef}>
      <Container className="heroInner">
        <div className="heroTopRow">
          <p translate="no">{locale === "zh" ? "产品与交互设计师" : "Product & Interaction Designer"}</p>
          <nav className="languageSwitch" aria-label="Language selection">
            <a className={locale === "en" ? "isActive" : ""} href="/" lang="en" aria-current={locale === "en" ? "page" : undefined}>
              EN
            </a>
            <span aria-hidden="true">/</span>
            <a className={locale === "zh" ? "isActive" : ""} href="/zh" lang="zh-CN" aria-current={locale === "zh" ? "page" : undefined}>
              中文
            </a>
          </nav>
        </div>
      </Container>

      <div className="heroRailViewport" aria-label="Project preview strip">
        <div className="heroRailMotion">
          <div className="heroRail">
            {repeatedHeroImages.map((image, index) => (
              <img
                className={image.className}
                src={image.src}
                alt=""
                decoding="async"
                fetchPriority={index === 0 ? "high" : "auto"}
                key={image.key}
              />
            ))}
          </div>
        </div>
      </div>

      <Container className="heroTitleContainer">
        <h1 className="heroTitle">
          <span className="heroTitleLine">
            <span className="heroTitleEntry">
              <span className="heroTitleText" ref={titleLineOneRef}>
                Designing <em>Meaningful</em>
              </span>
            </span>
          </span>
          <span className="heroTitleLine">
            <span className="heroTitleEntry">
              <span className="heroTitleText" ref={titleLineTwoRef}>
                <em>Digital</em> Products.
              </span>
            </span>
          </span>
        </h1>
      </Container>
    </section>
  );
}
