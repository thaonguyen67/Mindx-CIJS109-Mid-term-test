import React from "react";

export default function Card({ item, onSelect, isActive }) {
  function handleKey(e) {
    if (e.key === "Enter" || e.key === " ") onSelect(item);
  }

  return (
    <div
      className={`card ${isActive ? "active" : ""}`}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item)}
      onKeyDown={handleKey}
      aria-pressed={isActive}
    >
      <img
        src={item.poster}
        alt={item.movieName}
        className="card-image"
        loading="lazy"
      />
      <div className="card-info">
        <div className="badge">Episode {item.episode}</div>
        <div className="card-title">{item.movieName}</div>
      </div>
    </div>
  );
}
