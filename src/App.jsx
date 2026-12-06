import { useState } from "react";
import Portrait from "./Portrait.jsx";
import { MARK, PRICES, PHONE, RATE, money } from "./data.js";

function Intro() {
  return (
    <section className="intro">
      <h1 className="sr">Prino</h1>
      <pre className="mark" aria-hidden="true">{MARK}</pre>
      <p className="handle">Prince Honore MUGWANEZA, Kigali</p>
      <p className="bio">I build websites and apps for businesses in Rwanda.</p>
      <p className="proof">I built KFX Journal, used by over 1,000 people every day.</p>
      <p className="sub">Full-stack developer. Clean, fast and made to bring you customers.</p>
      <div className="links">
        <a className="l main" href="#prices">see prices</a>
        <a className="l" href="https://kfxjournal.com" target="_blank" rel="noopener">kfxjournal.com</a>
        <a className="l" href="https://x.com/Prino_NQ" target="_blank" rel="noopener">x</a>
        <a className="l" href={"https://wa.me/" + PHONE} target="_blank" rel="noopener">whatsapp</a>
        <a className="l" href="mailto:honofx@gmail.com">email</a>
      </div>
    </section>
  );
}

function Pricing() {
  const [cur, setCur] = useState("USD");
  const [sel, setSel] = useState(null);
  const item = PRICES.find((p) => p.id === sel);
  const msg = "Hi Prino, I\u2019m interested in: " + (item ? item.name : "a website") + ". Can we talk?";
  return (
    <section className="menu" id="prices">
      <h2>Website prices</h2>
      <p>Pick one to start. Final quote depends on pages, features and content.</p>
      <div className="rule" aria-hidden="true">{"-".repeat(200)}</div>
      <div className="tog" role="group" aria-label="Currency">
        {["USD", "RWF"].map((c) => (
          <button key={c} aria-pressed={cur === c} onClick={() => setCur(c)}>{c}</button>
        ))}
      </div>
      <div>
        {PRICES.map((p) => (
          <button
            key={p.id}
            className="row"
            aria-pressed={sel === p.id}
            onClick={() => setSel(sel === p.id ? null : p.id)}
          >
            <span className="cur" aria-hidden="true">{sel === p.id ? ">" : ""}</span>
            <span className="rn">{p.name}</span>
            <span className="lead" aria-hidden="true" />
            <span className="rp">{(p.from ? "from " : "") + money(p.usd, cur)}</span>
            <span className="rd">{p.desc + " (" + p.time + ")"}</span>
          </button>
        ))}
      </div>
      <div className="cta">
        <p>{item ? "You picked: " + item.name + "." : "Not sure which one? Tell me about your business."}</p>
        <a
          className="l main"
          href={"https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg)}
          target="_blank"
          rel="noopener"
        >
          start on whatsapp
        </a>
      </div>
      <p className="note">
        {cur === "RWF"
          ? "RWF converted at about " + RATE.toLocaleString("en-US") + " per USD, rounded."
          : "Prices in US dollars."}
      </p>
    </section>
  );
}

export default function App() {
  return (
    <div className="wrap">
      <div className="page">
        <Portrait />
        <div className="main">
          <Intro />
          <Pricing />
          <footer>
            <span>\u00a9 2026 Prino, Kigali</span>
            <a href="mailto:honofx@gmail.com">honofx@gmail.com</a>
          </footer>
        </div>
      </div>
    </div>
  );
}
