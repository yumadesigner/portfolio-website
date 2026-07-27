import React from "react";
import { navItems } from "../data";
import { Container } from "./Container";
import { Logo } from "./Logo";

export function GlobalNavigation({ activeHref = "#projects", indicatorStyle, onNavigate }) {
  return (
    <header className="siteNav">
      <Container className="navContainer">
        <Logo />
        <nav className="navMenu" aria-label="Primary navigation">
          <span className="navIndicator" style={indicatorStyle} aria-hidden="true" />
          {navItems.map((item) => (
            <a
              className={activeHref === item.href ? "isActive" : ""}
              href={item.href}
              key={item.href}
              onClick={(event) => onNavigate?.(event, item.href)}
            >
              <span className="navNumber">{item.number}</span>
              <span className="navTextRoll">
                <span>{item.label}</span>
                <span aria-hidden="true">{item.label}</span>
              </span>
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
