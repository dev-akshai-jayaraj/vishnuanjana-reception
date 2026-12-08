import { reception as r } from "../data/reception";
import Reveal from "./Reveal";

function Person({ p, role }) {
  return (
    <article className="person">
      <p className="eyebrow">{role}</p>
      <h2 className="person__name">{p.name}</h2>
      <p className="person__parents">
        {p.parents[0]}
        <br />
        {p.parents[1]}
      </p>
      <p className="person__home">
        {p.home}
        <br />
        {p.place}
      </p>
    </article>
  );
}

// Groom first, then bride.
export default function Couple() {
  return (
    <section className="couple" id="couple" aria-label="The couple and their families">
      <Reveal className="wrap couple__grid">
        <Person p={r.groom} role="The Groom" />
        <span className="pillar" aria-hidden="true" />
        <Person p={r.bride} role="The Bride" />
      </Reveal>
      <Reveal className="wrap">
        <figure className="frame">
          <img src={r.widePhoto.src} alt={r.widePhoto.alt} loading="lazy" />
        </figure>
      </Reveal>
    </section>
  );
}
