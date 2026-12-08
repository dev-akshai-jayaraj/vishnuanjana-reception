import { reception as r } from "../data/reception";
import { Divider } from "./Ornaments";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__close">{r.footer.closing}</p>
        <Divider />
        <p className="footer__families">
          {r.footer.line}
          <br />
          the families of {r.footer.families}
        </p>
        <p className="monogram monogram--small" aria-hidden="true">
          {r.groom.name[0]}
          <span />
          {r.bride.name[0]}
        </p>
      </div>
    </footer>
  );
}
