"use client";
import React from "react";
export function Footer({ children, links = [], label = "Footer" }) {
  return (
    <footer className="forma-footer">
      <div>{children}</div>
      {links.length > 0 && (
        <nav aria-label={label}>
          {links.map(({ label, href }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </footer>
  );
}
