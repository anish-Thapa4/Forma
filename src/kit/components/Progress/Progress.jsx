"use client";

import React from "react";

export function Progress({ label, value, max = 100 }) {
  const amount = Math.max(0, Math.min(value, max));
  return (
    <label className="forma-progress">
      <span>
        {label} <b>{Math.round((amount / max) * 100)}%</b>
      </span>
      <progress max={max} value={amount} />
    </label>
  );
}
