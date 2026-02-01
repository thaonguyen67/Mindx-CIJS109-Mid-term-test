import React from "react";
import Card from "./Card";
import releases from "../data/releases";

export default function NewRelease({ onSelect, selectedId }) {
  // show 6 cards by skipping the first (banner) entry
  const list = releases.slice(1);

  return (
    <section className="new-release">
      <h3>New Release</h3>
      <div className="cards-row">
        {list.map((r) => (
          <Card
            key={r.id}
            item={r}
            onSelect={onSelect}
            isActive={selectedId === r.id}
          />
        ))}
      </div>
    </section>
  );
}
