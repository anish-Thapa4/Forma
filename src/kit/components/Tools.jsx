"use client";

import React, { useState, useRef } from "react";
import { Checkbox } from "./Checkbox/Checkbox.jsx";
import { Slider } from "./Slider/Slider.jsx";
import { Icon } from "./Icon/Icon.jsx";

export function ProgressRing({ label, value, max = 100, size = 96 }) {
  const limit = max > 0 ? max : 100;
  const amount = Math.max(0, Math.min(value, limit));
  const percent = (100 * amount) / limit;
  return (
    <span
      className="forma-progress-ring"
      style={{ width: size }}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={amount}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="43" stroke="var(--line)" />
        <circle
          cx="50"
          cy="50"
          r="43"
          pathLength="100"
          strokeDasharray={percent + " 100"}
          strokeLinecap="round"
          stroke="var(--accent)"
        />
      </svg>
      <b>{Math.round(percent)}%</b>
    </span>
  );
}

export function RoadmapChecklist({ label, items, completed, onChange }) {
  const count = items.filter((item) => completed.includes(item)).length;
  return (
    <fieldset className="forma-checklist">
      <legend>
        {label} · {count} / {items.length}
      </legend>
      {items.map((item) => {
        const done = completed.includes(item);
        return (
          <label key={item}>
            <Checkbox
              checked={done}
              onChange={() =>
                onChange(
                  done
                    ? completed.filter((x) => x !== item)
                    : [...completed, item],
                )
              }
            />
            <span>{item}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

export function TimelineScrubber({ label, events, value, onChange }) {
  if (!events.length) return null;
  const index = Math.max(0, Math.min(events.length - 1, value));
  return (
    <div className="forma-timeline">
      <Slider
        label={label}
        min={0}
        max={events.length - 1}
        value={index}
        disabled={events.length === 1}
        format={(i) => events[i].label}
        onChange={onChange}
      />
      <div className="forma-time-ends">
        <small>{events[0].label}</small>
        <small>{events.at(-1).label}</small>
      </div>
      <div aria-live="polite">{events[index].content}</div>
    </div>
  );
}

export function Quiz({ question, choices, answer, explanation }) {
  const [pick, setPick] = useState(null);
  const name = React.useId();
  return (
    <fieldset className="forma-quiz">
      <legend>{question}</legend>
      {choices.map((item, i) => (
        <label key={item}>
          <input
            className="forma-choice"
            type="radio"
            name={name}
            checked={pick === i}
            onChange={() => setPick(i)}
          />
          {item}
        </label>
      ))}
      <div role="status">
        {pick !== null &&
          (pick === answer ? <>Correct. {explanation}</> : "Try again.")}
      </div>
    </fieldset>
  );
}

export function Card({ children, onMove, label = "Card", className = "" }) {
  const drag = useRef(null);
  const [offset, setOffset] = useState(null);
  React.useEffect(() => () => clearTimeout(drag.current?.timer), []);
  function finish(e) {
    const current = drag.current;
    if (!current || e.pointerId !== current.id) return;
    clearTimeout(current.timer);
    drag.current = null;
    setOffset(null);
    if (e.type === "pointerup" && current.ready)
      onMove({ x: e.clientX - current.x, y: e.clientY - current.y });
  }
  return (
    <article
      className={"card forma-card " + className}
      style={
        offset
          ? { translate: offset.x + "px " + offset.y + "px", zIndex: 2 }
          : undefined
      }
    >
      {onMove && (
        <button
          type="button"
          className="forma-grip"
          aria-label={"Move " + label}
          title="Hold to drag or use arrow keys"
          onPointerDown={(e) => {
            if (e.button !== 0 || !e.isPrimary) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            const current = { id: e.pointerId, x: e.clientX, y: e.clientY };
            drag.current = current;
            current.timer = setTimeout(() => {
              current.ready = true;
              setOffset({ x: 0, y: 0 });
            }, 260);
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (d?.ready && d.id === e.pointerId)
              setOffset({ x: e.clientX - d.x, y: e.clientY - d.y });
          }}
          onPointerUp={finish}
          onPointerCancel={finish}
          onLostPointerCapture={finish}
          onKeyDown={(e) => {
            const move = {
              ArrowUp: [0, -16],
              ArrowDown: [0, 16],
              ArrowLeft: [-16, 0],
              ArrowRight: [16, 0],
            }[e.key];
            if (move) {
              e.preventDefault();
              onMove({ x: move[0], y: move[1] });
            }
          }}
        >
          <Icon name="lucide:ellipsis" size={18} />
        </button>
      )}
      {children}
    </article>
  );
}
