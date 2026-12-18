"use client";
import { useRef, useState } from "react";
import {
  AppShell,
  ArticleHeader,
  Card,
  ChapterPager,
  InlineTerm,
  ProgressRing,
  PullQuote,
  Quiz,
  ReadingProgress,
  ReadingToolbar,
  RoadmapChecklist,
  Slider,
  TableOfContents,
  TimelineScrubber,
  configurePerch,
} from "@anish-thapa4/forma";

export function Reader() {
  const chapters = ["Start", "Finish"] as const;
  const [chapter, setChapter] = useState<(typeof chapters)[number]>("Start");
  const [completed, setCompleted] = useState<string[]>([]);
  const [size, setSize] = useState(18);
  const target = useRef<HTMLElement>(null);
  return (
    <AppShell
      layout="reader"
      navigation={
        <TableOfContents
          items={chapters}
          value={chapter}
          onChange={setChapter}
        />
      }
    >
      <article ref={target}>
        <ArticleHeader title={chapter} />
        <ReadingProgress target={target} />
        <ReadingToolbar size={size} onChange={setSize} />
        <PullQuote source="Source">Text</PullQuote>
        <InlineTerm term="Term">Meaning</InlineTerm>
        <ProgressRing label="Progress" value={completed.length} max={2} />
        <RoadmapChecklist
          label="Steps"
          items={chapters}
          completed={completed}
          onChange={setCompleted}
        />
        <TimelineScrubber
          label="Time"
          events={chapters.map((label) => ({ label, content: label }))}
          value={chapters.indexOf(chapter)}
          onChange={(i) => setChapter(chapters[i])}
        />
        <Quiz question="First?" choices={chapters} answer={0} />
        <Card onMove={({ x, y }) => Math.hypot(x, y)}>Drag</Card>
        <Slider
          label="Perch"
          value={50}
          onChange={(intensity) => configurePerch({ intensity })}
        />
        <ChapterPager
          chapters={chapters}
          value={chapter}
          onChange={setChapter}
        />
      </article>
    </AppShell>
  );
}
