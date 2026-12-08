import { reception as r } from "../data/reception";
import Reveal from "./Reveal";

function Person({ p, role, delay }) {
  return (
    <Reveal as="article" className="person glass glare" delay={delay}>
      <span className="medallion" aria-hidden="true">
        <span className="script">{p.name[0]}</span>
      </span>
      <p className="kicker">{role}</p>
      <h3 className="person__name">{p.name}</h3>
      <p className="person__parents">
        {p.parents[0]}
        <br />
        {p.parents[1]}
      </p>
      <p className="person__home">
        {p.home}, {p.place}
      </p>
    </Reveal>
  );
}

// Groom first, then bride.
export default function Couple() {
  return (
    <section className="section" id="couple" aria-labelledby="couple-title">
      <div className="wrap">
        <h2 className="section-title script" id="couple-title">The Couple</h2>
        <div className="couple">
          <Person p={r.groom} role="The Groom" />
          <p className="couple__amp script" aria-hidden="true">&amp;</p>
          <Person p={r.bride} role="The Bride" delay={150} />
        </div>
      </div>
    </section>
  );
}
