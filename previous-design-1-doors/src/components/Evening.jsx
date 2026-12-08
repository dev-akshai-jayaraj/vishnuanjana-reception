import { reception as r } from "../data/reception";
import useCountdown from "../hooks/useCountdown";
import { downloadIcs, googleCalendarUrl } from "../lib/calendar";
import { Moon } from "./Ornaments";
import Reveal from "./Reveal";

function Countdown() {
  const c = useCountdown(r.event.startISO);
  if (c.done) return <p className="count__done">The evening has begun. Thank you for being with us.</p>;
  const cells = [
    ["days", c.days],
    ["hours", c.hours],
    ["minutes", c.mins],
    ["seconds", c.secs],
  ];
  return (
    <div className="count" role="timer" aria-label={`${c.days} days, ${c.hours} hours and ${c.mins} minutes to go`}>
      {cells.map(([label, v]) => (
        <p className="count__cell" key={label}>
          <span className="count__num">{String(v).padStart(2, "0")}</span>
          <span className="count__label">{label}</span>
        </p>
      ))}
    </div>
  );
}

const shortHour = (t) => t.replace(":00", "");

// The details sit inside a tall palace window that looks out on the night sky.
export default function Evening() {
  const { venue: v, time } = r;

  return (
    <section className="evening" id="evening">
      <div className="wrap">
        <div className="window">
          <span className="window__stars" aria-hidden="true" />
          <Moon className="window__moon" />
          <Reveal className="window__body">
            <p className="eyebrow">Join us after sunset</p>
            <h2 className="evening__title">The Evening Reception</h2>

            <div className="date">
              <p className="date__month">{r.month}</p>
              <p className="date__side">{r.weekday}</p>
              <p className="date__day">{r.day}</p>
              <p className="date__side">
                {shortHour(time.from)} to {shortHour(time.to)} {time.period}
              </p>
              <p className="date__year">{r.year}</p>
            </div>

            <div className="place">
              {v.name && <p className="place__name">{v.name}</p>}
              {v.name && v.addr && <p>{v.addr}</p>}
              <p className={v.name ? undefined : "place__name"}>{r.region}</p>
            </div>

            <div className="actions">
              {v.map && (
                <a className="btn btn--gold" href={v.map} target="_blank" rel="noopener">
                  Get directions
                </a>
              )}
              <a
                className={`btn ${v.map ? "btn--line" : "btn--gold"}`}
                href={googleCalendarUrl(r.event)}
                target="_blank"
                rel="noopener"
              >
                Add to Google Calendar
              </a>
              <button type="button" className="btn btn--line" onClick={() => downloadIcs(r.event)}>
                Add to Apple or Outlook
              </button>
            </div>

            <Countdown />
          </Reveal>
          <span className="window__sill" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
