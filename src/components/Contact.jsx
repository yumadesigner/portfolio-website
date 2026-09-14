import React, { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Container } from "./Container";
import { useSectionReveal } from "../hooks/useSectionReveal";

export function Contact({ locale = "en" }) {
  const isZh = locale === "zh";
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);
  const [copied, setCopied] = useState(false);
  const email = "yuma.design.pro@email.com";

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <section className="contactSection" id="contact" ref={sectionRef} translate="no">
      <Container className="contactGrid">
        <a className="contactLinkedin" data-reveal="copy" data-reveal-delay="360" href="https://www.linkedin.com/in/yu-ma-9b9b8637a/" target="_blank" rel="noreferrer">
          <img src="/assets/figma/linkedin.png" alt="LinkedIn" loading="lazy" decoding="async" />
        </a>
        <h2 data-reveal="title" data-reveal-delay="100">{isZh ? "联系方式" : "Contact"}</h2>

        <div className="contactLinks" aria-label={isZh ? "联系方式" : "Contact links"} data-reveal="copy" data-reveal-delay="620">
          <a className="emailLine" href={`mailto:${email}`}>
            <span>{isZh ? "邮箱" : "Email"}</span>
            <strong>{email}</strong>
          </a>
          <button className={`copyEmailButton${copied ? " isCopied" : ""}`} type="button" onClick={copyEmail} aria-label={isZh ? "复制邮箱地址" : "Copy email"}>
            {copied ? <Check size={16} strokeWidth={1.8} /> : <Copy size={16} strokeWidth={1.8} />}
            <span>{copied ? (isZh ? "已复制" : "Copied") : (isZh ? "复制" : "Copy")}</span>
          </button>
        </div>

        <button
          className="backToTop"
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("portfolio:smooth-scroll", { detail: { top: 0 } }))}
        >
          {isZh ? "返回顶部 ↑" : "Back to Top ↑"}
        </button>
      </Container>
    </section>
  );
}
