import React from "react";

export default function Hero({ movie }) {
  const bg = movie?.image || movie?.poster || "";

  return (
    <section className="hero" style={{ backgroundImage: `url(${bg})` }}>
      <div className="hero-overlay">
        <h2 className="hero-title">{movie?.movieName || "Weather With You"}</h2>
        <p className="hero-desc">{movie?.description || ""}</p>
      </div>
    </section>
  );
}
