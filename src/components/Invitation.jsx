import { reception as r } from "../data/reception";
import Reveal from "./Reveal";

export default function Invitation() {
  return (
    <section className="invite" id="invite">
      <Reveal className="wrap invite__inner">
        <span className="rule" aria-hidden="true" />
        <h2 className="invite__lead">{r.invitation.lead}</h2>
        <p className="invite__sub">{r.invitation.sub}</p>
        {r.ceremony?.title && (
          <p className="invite__ceremony">
            <span className="kicker">{r.ceremony.title}</span>
            <span>{r.ceremony.place}</span>
          </p>
        )}
      </Reveal>
    </section>
  );
}
