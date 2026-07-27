import React from "react";

export function SectionLabel({ children, className = "", dark = false, variant = "dot", ...props }) {
  const labelClassName = ["sectionLabel", dark ? "sectionLabelDark" : "", variant === "brace" ? "sectionLabelBrace" : "", className]
    .filter(Boolean)
    .join(" ");

  return <p className={labelClassName} {...props}>{variant === "brace" ? `{ ${String(children).toUpperCase()} }` : children}</p>;
}
