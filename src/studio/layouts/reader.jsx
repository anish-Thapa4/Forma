import React, { useState, useRef } from "react";
import {
  AppShell,
  ArticleHeader,
  ReadingToolbar,
  ReadingProgress,
  TableOfContents,
  PullQuote,
  ChapterPager,
  InlineTerm,
  Quiz,
} from "../../kit/ui.jsx";

const chapters = [
  [
    "Before sunrise",
    "Look east before the first direct light reaches the street. The sky brightens well before the sun clears the horizon. A thin cloud can send that first light back down into a shaded courtyard.",
    "Find a pale wall facing the dawn. Stand beside it and look at the opposite side of the street. Watch for the moment when the windows begin to show their own color.",
    "For a few minutes the windows hold more sky than the street does.",
    "Which surface returns more light?",
    ["Pale plaster", "Black velvet"],
    0,
  ],
  [
    "The midday street",
    "At noon, look for the shortest shadow under a balcony. When the sun is high, even a narrow ledge can draw a crisp dark border across a bright wall.",
    "Cross to the shaded side of the road. Give your eyes a minute to adjust. Notice how much color the pavement reflects onto the underside of the balcony.",
    "Shade has a color of its own.",
    "Where will you see the sharpest shadow?",
    ["Under a cloud", "In direct sun"],
    1,
  ],
  [
    "After sunset",
    "The sky still lights the upper floors when the pavement has gone dark. Walk to the end of a street and look back at the last patch of reflected sun.",
    "Wait for a street lamp to come on. Compare the warm pool of light beneath it with the blue that remains overhead. Make a note of when the two seem equally bright.",
    "The last daylight is easiest to see beside a lamp.",
    "What makes a warm lamp stand out at dusk?",
    ["A blue sky", "A matching orange wall"],
    0,
  ],
];
const titles = chapters.map((c) => c[0]);
export function Reader() {
  const [title, select] = useState(titles[0]);
  const [size, resize] = useState(18);
  const body = useRef(null);
  const index = titles.indexOf(title);
  const [, intro, exercise, quote, question, choices, answer] = chapters[index];
  function jump(next) {
    select(next);
    body.current.scrollTop = 0;
  }
  return (
    <AppShell
      layout="reader"
      navigation={
        <TableOfContents items={titles} value={title} onChange={jump} />
      }
    >
      <article>
        <div className="row between wrap">
          <b>Field notes</b>
          <ReadingToolbar size={size} onChange={resize} />
        </div>
        <ReadingProgress key={title} target={body} />
        <div
          className="reader-scroll"
          tabIndex={0}
          role="region"
          aria-label="Chapter text"
          ref={body}
        >
          <div key={title} className="forma-fade">
            <ArticleHeader
              title={title}
              eyebrow={"LIGHT IN THE CITY  /  0" + (index + 1)}
              byline="A walking guide · 2 min read"
            />
            <div className="reader-prose" style={{ fontSize: size }}>
              <p>{intro}</p>
              <PullQuote>{quote}</PullQuote>
              <h3>Try it on your walk</h3>
              <p>{exercise}</p>
              <p>
                Sketch the scene in three shades. Use{" "}
                <InlineTerm term="negative space">
                  The shapes between and around the objects in a composition.
                </InlineTerm>{" "}
                to map the outline of the sky.
              </p>
            </div>
            <Quiz {...{ question, choices, answer }} />
          </div>
        </div>
        <ChapterPager chapters={titles} value={title} onChange={jump} />
      </article>
    </AppShell>
  );
}
