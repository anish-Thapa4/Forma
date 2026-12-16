"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

export function Accordion({ items }) {
  const name = React.useId();
  return (
    <div className="forma-accordion">
      {items.map(({ title, content }) => (
        <details name={name} key={title}>
          <summary>
            {title}
            <ChevronDown size={16} />
          </summary>
          <div>{content}</div>
        </details>
      ))}
    </div>
  );
}
