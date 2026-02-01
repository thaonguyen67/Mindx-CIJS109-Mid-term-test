import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import NewRelease from "./components/NewRelease";
import releases from "./data/releases";

function App() {
  const [selected, setSelected] = useState(releases[0]);

  return (
    <div id="root">
      <Header />
      <main>
        <section className="explore">
          <div className="explore-header">
            <div>
              <h2>Explore</h2>
              <p className="muted">What are you gonna watch today ?</p>
            </div>
          </div>
          <Hero movie={selected} />
        </section>

        <NewRelease onSelect={setSelected} selectedId={selected.id} />
      </main>
    </div>
  );
}

export default App;
