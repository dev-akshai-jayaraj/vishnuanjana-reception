import { reception as r } from "../data/reception";
import { Chandelier } from "./Ornaments";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <Chandelier className="hero__chandelier" />
      <div className="hero__text">
        <p className="eyebrow">The wedding reception of</p>
        <h1 className="hero__names">
          {r.groom.name} <span className="amp">&amp;</span> {r.bride.name}
        </h1>
        <p className="hero__date">
          {r.dateLong}
          <br />
          {r.time.from} to {r.time.to} {r.time.period} · in the evening
        </p>
      </div>
      <figure className="arch arch--hero">
        <img src={r.heroPhoto.src} alt={r.heroPhoto.alt} fetchPriority="high" />
      </figure>
    </header>
  );
}
