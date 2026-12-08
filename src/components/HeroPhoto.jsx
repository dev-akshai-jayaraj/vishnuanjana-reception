import { reception as r } from "../data/reception";

// The chosen opening photo: portrait version on phones, landscape version on wide screens.
export default function HeroPhoto({ className = "", alt = "" }) {
  const p = r.openingPhoto;
  const cls = [className, p.band && "is-band", !p.tint && "no-tint"].filter(Boolean).join(" ");
  return (
    <picture className={cls} style={{ "--photo-pos": p.pos, "--photo-pos-wide": p.widePos || p.pos }}>
      <source media="(min-width: 800px) and (orientation: landscape)" srcSet={p.wide} />
      <img src={p.phone} alt={alt} fetchPriority="high" />
    </picture>
  );
}
