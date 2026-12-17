"use client";
import React from "react";
export function Loading({ label = "Loading", size = "md" }) {
  return (
    <span role="status" className="forma-loading" data-size={size}>
      <span aria-hidden="true" />
      {label}
    </span>
  );
}
