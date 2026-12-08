import { reception as r } from "../data/reception";
import HeroPhoto from "./HeroPhoto";
import { Bokeh } from "./Lights";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <HeroPhoto className="hero__photo" alt={r.openingPhoto.alt} />
      <div className="hero__shade" />
      <Bokeh count={18} />
      <div className="hero__content">
        <p className="kicker">The wedding reception of</p>
        <h1 className="script hero__names">
          {r.groom.name} <span>&amp;</span> {r.bride.name}
        </h1>
        <p className="hero__line">
          <span>{r.weekday}, {r.day} {r.month} {r.year}</span>
          <span className="hero__dot" aria-hidden="true" />
          <span>{r.time.from} – {r.time.to} {r.time.period}</span>
        </p>
      </div>
      <a className="hero__cue" href="#invite" aria-label="Scroll to the invitation">
        <span />
      </a>
    </header>
  );
}
