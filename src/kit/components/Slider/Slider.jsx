"use client";

import React from "react";

export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  format = String,
  disabled,
  name,
}) {
  const amount = Math.max(min, Math.min(max, value));
  const fraction = max > min ? (amount - min) / (max - min) : 0;
  const text = format(amount);
  return (
    <label className="forma-slider">
      <span>{label}</span>
      <span className="forma-slider-value" aria-hidden="true">
        {text}
      </span>
      <span className="forma-slider-control">
        <input
          type="range"
          name={name}
          min={min}
          max={max}
          step={step}
          value={amount}
          aria-valuetext={text}
          disabled={disabled}
          onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        />
        <span
          aria-hidden="true"
          className="forma-slider-track"
          data-empty={fraction === 0}
          style={{ "--position": fraction * 100 + "%" }}
        >
          <span className="forma-slider-travel">
            <span className="forma-slider-thumb" />
          </span>
        </span>
      </span>
    </label>
  );
}
