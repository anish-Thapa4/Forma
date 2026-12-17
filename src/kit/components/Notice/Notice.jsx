"use client";

import React from "react";
import { Icon } from "../Icon/Icon.jsx";
import { Button } from "../Button/Button.jsx";

export function Notice({ title, children, onDismiss }) {
  return (
    <div className="forma-notice">
      <div>
        <strong>{title}</strong>
        <div>{children}</div>
      </div>
      {onDismiss && (
        <Button variant="icon" aria-label="Dismiss notice" onClick={onDismiss}>
          <Icon name="lucide:x" size={16} />
        </Button>
      )}
    </div>
  );
}
