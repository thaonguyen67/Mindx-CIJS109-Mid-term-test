import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <span className="site-title">Anonime</span>
        </div>
        <div className="nav-item nav-home">
          <a href="#">Home</a>
        </div>
        <div className="nav-item nav-list">
          <a href="#">List anime</a>
        </div>
        <div className="search">
          <input aria-label="Search" placeholder="Search anime or movie" />
        </div>
      </div>
    </header>
  );
}
