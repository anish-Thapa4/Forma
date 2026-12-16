"use client";

import React from "react";
import { X } from "lucide-react";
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
          <X size={16} />
        </Button>
      )}
    </div>
  );
}
