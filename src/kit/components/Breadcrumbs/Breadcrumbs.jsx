"use client";
import { Action } from "../Action/Action.jsx";
import React from "react";
import { Icon } from "../Icon/Icon.jsx";
export function Breadcrumbs({ items, current, label = "Breadcrumb" }) {
  return (
    <nav aria-label={label} className="forma-breadcrumbs">
      <ol>
        {items.map(({ href, label, onClick }) => (
          <li key={href ?? label}>
            {onClick ? (
              <Action onClick={onClick}>{label}</Action>
            ) : (
              <a href={href}>{label}</a>
            )}
            <Icon name="lucide:chevron-right" size={14} />
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
