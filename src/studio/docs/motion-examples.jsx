import React, { useState } from "react";
import { Icon, Button, Segments } from "../../kit/ui.jsx";

const feedback = {
  Confirm: [
    "lucide:check",
    "Changes saved",
    "Use a brief bounce to confirm a completed action.",
  ],
  Shake: [
    "lucide:circle-exclamation-point",
    "Enter a valid email",
    "Draw attention to an invalid field once. Always explain what needs fixing in text.",
  ],
  Ring: [
    "lucide:bell",
    "New activity",
    "Highlight new information with a single expanding ring.",
  ],
};
const panels = ["Planning", "In progress", "Ready to review"];
export function MotionExamples({ title, Code }) {
  const [effect, choose] = useState("Forward");
  const [duration, setDuration] = useState(300);
  const [position, move] = useState(0);
  const [run, replay] = useState(0);
  const [outcome, setOutcome] = useState("Confirm");
  const again = (
    <Button aria-label="Replay animation" onClick={() => replay((n) => n + 1)}>
      <Icon name="lucide:rotate-ccw" size={15} />
      Replay
    </Button>
  );
  if (title === "Transitions") {
    const className = "forma-" + effect.toLowerCase();
    return (
      <>
        <p>
          Slide between steps, zoom into a detail or reveal a new panel with a
          wipe. Adjust the duration and try another step to compare the effects.
        </p>
        <div className="demo motion-lab">
          <Segments
            label="Transition"
            values={["Forward", "Back", "Zoom", "Wipe"]}
            value={effect}
            onChange={choose}
          />
          <div className="motion-canvas">
            <div
              key={effect + run + "-" + position}
              className={"motion-panel " + className}
              style={{ "--forma-duration": duration + "ms" }}
            >
              <span className="motion-symbol">
                <Icon name="lucide:folder" size={21} />
              </span>
              <div>
                <small>Project board · {position + 1} / 3</small>
                <h3>{panels[position]}</h3>
              </div>
            </div>
          </div>
          <label className="speed">
            Duration
            <input
              aria-label="Duration in milliseconds"
              type="range"
              min="100"
              max="900"
              step="50"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              onPointerUp={() => replay((n) => n + 1)}
              onKeyUp={() => replay((n) => n + 1)}
            />
            <output>{duration} ms</output>
          </label>
          <div className="row between wrap">
            {again}
            <Button
              variant="primary"
              onClick={() => move((n) => (n + (effect === "Back" ? 2 : 1)) % 3)}
            >
              {effect === "Back" ? "Previous step" : "Next step"}
              <Icon
                name={
                  effect === "Back" ? "lucide:arrow-left" : "lucide:arrow-right"
                }
                size={15}
              />
            </Button>
          </div>
        </div>
        <p>
          Apply the class to the incoming panel. In React, change its key when
          the step changes. Set <code>--forma-distance</code> to adjust slide
          distance.
        </p>
        <Code lang="html">{`<section class="${className}" style="--forma-duration: ${duration}ms">
  ${panels[position]}
</section>`}</Code>
      </>
    );
  }
  if (title !== "Action feedback") return null;
  const [icon, message, hint] = feedback[outcome],
    className = "forma-" + outcome.toLowerCase();
  return (
    <>
      <p>{hint} The label stays visible when reduced motion is enabled.</p>
      <div className="demo motion-lab">
        <Segments
          label="Action feedback"
          values={Object.keys(feedback)}
          value={outcome}
          onChange={setOutcome}
        />
        <div className="motion-canvas" role="status">
          <b className={"motion-tile " + className} key={outcome + run}>
            <Icon name={icon} size={18} />
            {message}
          </b>
        </div>
        {again}
      </div>
      <p>
        Keep the status region mounted and update the child when an action
        completes. Use a new key for each result to replay the effect.
      </p>
      <Code>{`<div role="status">
  <span key={resultId} className="${className}" style={{display:"inline-block"}}>
    ${message}
  </span>
</div>`}</Code>
    </>
  );
}
