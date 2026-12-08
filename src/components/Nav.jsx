import { useEffect, useState } from "react";

const LINKS = [
  ["couple", "Couple"],
  ["evening", "Evening"],
  ["moments", "Moments"],
  ["countdown", "Countdown"],
];

// Floating glass navigation bar; highlights the section in view.
export default function Nav({ visible }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className={`nav${visible ? " is-visible" : ""}`} aria-label="Sections">
      {LINKS.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? "is-active" : undefined} tabIndex={visible ? 0 : -1}>
          {label}
        </a>
      ))}
    </nav>
  );
}
