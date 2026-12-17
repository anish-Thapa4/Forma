"use client";

import React from "react";
import { Icon } from "../Icon/Icon.jsx";

export function Accordion({ items }) {
  const name = React.useId();
  return (
    <div className="forma-accordion">
      {items.map(({ title, content }) => (
        <details name={name} key={title}>
          <summary>
            {title}
            <Icon name="lucide:chevron-down" size={16} />
          </summary>
          <div>{content}</div>
        </details>
      ))}
    </div>
  );
}
