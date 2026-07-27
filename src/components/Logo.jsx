import React from "react";

export function Logo({ tone = "dark" }) {
  return (
    <a className={`logo logo-${tone}`} href="#home" aria-label="MA.YU home">
      <img src="/assets/figma/logo-black.svg" alt="MY / MA.YU" />
    </a>
  );
}
