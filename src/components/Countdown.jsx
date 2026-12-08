import { reception as r } from "../data/reception";
import useCountdown from "../hooks/useCountdown";
import Reveal from "./Reveal";

const pad = (n) => String(n).padStart(2, "0");

export default function Countdown() {
  const c = useCountdown(r.event.startISO);
  const cells = [
    ["Days", pad(c.days)],
    ["Hours", pad(c.hours)],
    ["Minutes", pad(c.mins)],
    ["Seconds", pad(c.secs)],
  ];

  return (
    <section className="section countdown" id="countdown" aria-labelledby="countdown-title">
      <div className="wrap">
        <h2 className="section-title script" id="countdown-title">Counting Down to the Evening</h2>
        {c.done ? (
          <p className="countdown__done">The celebration has begun. Thank you for being with us.</p>
        ) : (
          <Reveal className="timer" role="timer" aria-label={`${c.days} days, ${c.hours} hours and ${c.mins} minutes to go`}>
            {cells.map(([label, v]) => (
              <div className="timer__tile glass glare" key={label}>
                <span className="timer__num">{v}</span>
                <span className="timer__label">{label}</span>
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
