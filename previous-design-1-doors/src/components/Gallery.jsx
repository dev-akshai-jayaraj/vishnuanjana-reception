import { useCallback, useEffect, useRef, useState } from "react";
import { reception as r } from "../data/reception";
import Reveal from "./Reveal";

function Lightbox({ items, index, onClose, onStep }) {
  const closeRef = useRef(null);
  const touchX = useRef(null);

  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [onClose, onStep]);

  const item = items[index];
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <button ref={closeRef} className="lb-btn lb-close" type="button" aria-label="Close" onClick={onClose}>×</button>
      <button className="lb-btn lb-prev" type="button" aria-label="Previous photo" onClick={() => onStep(-1)}>‹</button>
      <img src={item.src} alt={item.alt} />
      <button className="lb-btn lb-next" type="button" aria-label="Next photo" onClick={() => onStep(1)}>›</button>
      <p className="lb-count">{index + 1} / {items.length}</p>
    </div>
  );
}

// Three arched frames, like a row of palace windows.
export default function Gallery() {
  const items = r.gallery;
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length]);

  return (
    <section className="gallery-sec" id="gallery">
      <div className="wrap">
        <p className="eyebrow">Moments</p>
        <h2 className="section-title">
          {r.groom.name} <span className="amp">&amp;</span> {r.bride.name}
        </h2>
        <div className="gallery">
          {items.map((g, i) => (
            <Reveal key={g.src} className="arch arch--small" delay={i * 120}>
              <button className="g" type="button" onClick={() => setOpen(i)} aria-label={`View photo: ${g.alt}`}>
                <img src={g.src} alt="" loading="lazy" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox items={items} index={open} onClose={close} onStep={step} />}
    </section>
  );
}
