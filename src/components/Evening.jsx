import { reception as r } from "../data/reception";
import { downloadIcs, googleCalendarUrl } from "../lib/calendar";
import { CalendarIcon, ClockIcon, MoonIcon, PinIcon } from "./Icons";
import { Bokeh } from "./Lights";
import Reveal from "./Reveal";

export default function Evening() {
  const { venue: v, time } = r;

  return (
    <section className="section evening" id="evening" aria-labelledby="evening-title">
      <Bokeh count={10} className="bokeh--soft" />
      <div className="wrap">
        <h2 className="section-title script" id="evening-title">The Evening</h2>
        <Reveal as="article" className="event glass glare">
          <MoonIcon />
          <p className="kicker">After sunset</p>
          <h3 className="event__title">Wedding Reception</h3>

          <ul className="event__rows">
            <li>
              <CalendarIcon />
              <span>
                {r.weekday}, {r.day} {r.month} {r.year}
              </span>
            </li>
            <li>
              <ClockIcon />
              <span>
                {time.from} {time.period} – {time.to} {time.period}
              </span>
            </li>
            <li>
              <PinIcon />
              <span>
                {v.name ? (
                  <>
                    <strong>{v.name}</strong>
                    {v.addr && <>, {v.addr}</>}, {r.region}
                  </>
                ) : (
                  r.region
                )}
              </span>
            </li>
          </ul>

          <div className="event__actions">
            {v.map && (
              <a className="btn btn--gold" href={v.map} target="_blank" rel="noopener">
                View Map Location
              </a>
            )}
            <a
              className={`btn ${v.map ? "btn--glass" : "btn--gold"}`}
              href={googleCalendarUrl(r.event)}
              target="_blank"
              rel="noopener"
            >
              Add to Google Calendar
            </a>
            <button type="button" className="btn btn--glass" onClick={() => downloadIcs(r.event)}>
              Apple / Outlook Calendar
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
