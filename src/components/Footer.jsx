import { reception as r } from "../data/reception";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__close">{r.footer.closing}</p>
        <p className="footer__families">
          {r.footer.line}
          <br />
          the families of {r.footer.families}
        </p>
        <p className="footer__tag">
          {r.hashtag} <span aria-hidden="true">|</span> {r.month} {r.year}
        </p>
      </div>
    </footer>
  );
}
