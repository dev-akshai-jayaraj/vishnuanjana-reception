import { reception as r } from "../data/reception";
import { Divider } from "./Ornaments";
import Reveal from "./Reveal";

export default function Invitation() {
  return (
    <section className="invite" id="invite">
      <Reveal className="wrap invite__text">
        <Divider />
        <h2 className="invite__lead">{r.invitation.lead}</h2>
        <p className="invite__sub">{r.invitation.sub}</p>
        <Divider />
      </Reveal>
    </section>
  );
}
