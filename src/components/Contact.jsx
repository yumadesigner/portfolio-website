import React, { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Container } from "./Container";
import { useSectionReveal } from "../hooks/useSectionReveal";

export function Contact() {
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
    <section className="contactSection" id="contact" ref={sectionRef}>
      <Container className="contactGrid">
        <a className="contactLinkedin" data-reveal="copy" data-reveal-delay="360" href="https://www.linkedin.com/in/yu-ma-9b9b8637a/" target="_blank" rel="noreferrer">
          <img src="/assets/figma/linkedin.png" alt="LinkedIn" loading="lazy" decoding="async" />
        </a>
        <h2 data-reveal="title" data-reveal-delay="100">Contact</h2>

        <div className="contactLinks" aria-label="Contact links" data-reveal="copy" data-reveal-delay="620">
          <a className="emailLine" href={`mailto:${email}`}>
            <span>Email</span>
            <strong>{email}</strong>
          </a>
          <button className={`copyEmailButton${copied ? " isCopied" : ""}`} type="button" onClick={copyEmail} aria-label="Copy email">
            {copied ? <Check size={16} strokeWidth={1.8} /> : <Copy size={16} strokeWidth={1.8} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <button
          className="backToTop"
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("portfolio:smooth-scroll", { detail: { top: 0 } }))}
        >
          Back to Top ↑
        </button>
      </Container>
    </section>
  );
}
