"use client";

import { useState, type ReactNode } from "react";

/** Filters ready-made article cards by topic. Every card is in the page's HTML. */
export function PostList({ topics, cards }: { topics: readonly string[]; cards: { key: string; topic: string; card: ReactNode; featured: ReactNode }[] }) {
  const [topic, setTopic] = useState("All");
  const shown = cards.filter((c) => topic === "All" || c.topic === topic);
  return (
    <>
      <div className="topic-filter" role="group" aria-label="Filter articles by topic">
        {["All", ...topics].map((name) => (
          <button key={name} type="button" className={name === topic ? "on" : ""} aria-pressed={name === topic} onClick={() => setTopic(name)}>{name}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "article" : "articles"}</p>
      <div className="post-grid mt-[72px] max-[860px]:mt-11">
        {shown.map(({ key, card, featured }, i) => <div key={key} className={i === 0 ? "col-span-full" : "grid"}>{i === 0 ? featured : card}</div>)}
      </div>
    </>
  );
}
