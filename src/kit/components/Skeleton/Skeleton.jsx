"use client";
import React from "react";
export function Skeleton({ lines = 3 }) {
  return (
    <div className="forma-skeleton" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
