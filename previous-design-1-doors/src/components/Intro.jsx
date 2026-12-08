import { reception as r } from "../data/reception";

function Door({ side }) {
  return (
    <div className={`door door--${side}`} aria-hidden="true">
      <span className="door__panel" />
      <span className="door__panel door__panel--low" />
      <span className="door__handle" />
    </div>
  );
}

// Palace doors. They swing open to show the hall behind them.
export default function Intro({ opened, onOpen }) {
  return (
    <div className={`cover${opened ? " is-open" : ""}`} inert={opened}>
      <Door side="l" />
      <Door side="r" />
      <div className="cover__plaque">
        <p className="monogram" aria-hidden="true">
          {r.groom.name[0]}
          <span />
          {r.bride.name[0]}
        </p>
        <p className="eyebrow">An Evening Reception</p>
        <p className="cover__names">
          {r.groom.name}
          <span className="amp">&amp;</span>
          {r.bride.name}
        </p>
        <p className="cover__date">{r.dateLong}</p>
        <button type="button" className="btn btn--gold" onClick={onOpen}>
          Open invitation
        </button>
      </div>
    </div>
  );
}
