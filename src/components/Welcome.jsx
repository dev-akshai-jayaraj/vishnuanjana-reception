import { reception as r } from "../data/reception";
import { Bokeh } from "./Lights";
import HeroPhoto from "./HeroPhoto";

// Welcome screen: a frosted card over the couple's photo, dimmed like a ballroom at night.
export default function Welcome({ opened, onOpen }) {
  return (
    <div className={`welcome${opened ? " is-open" : ""}`} inert={opened}>
      <HeroPhoto className="welcome__photo" />
      <div className="welcome__shade" />
      <Bokeh count={14} />
      <div className="welcome__card glass glare">
        <p className="kicker">You are cordially invited to</p>
        <p className="script welcome__names">
          {r.groom.name} <span>&amp;</span> {r.bride.name}
        </p>
        <p className="welcome__what">Evening Reception</p>
        <p className="welcome__date">
          {r.weekday} · {r.day} {r.month} {r.year}
        </p>
        <button type="button" className="btn btn--gold" onClick={onOpen}>
          View Invitation
        </button>
      </div>
    </div>
  );
}
