// How something looks right before it opens and while it closes. Whatever uses these sets `inert` as long as it closes.

export const fade = "astra:starting:opacity-0 astra:inert:opacity-0";

/** For what stays visible while it moves. With reduced motion it does not move, so it fades. */
export const reducedFade = "astra:motion-reduce:starting:opacity-0 astra:motion-reduce:inert:opacity-0";

/** Overshoots, but only while opening. At the end of closing, it would hide an overlay too early. */
export const spring =
  `${fade} astra:motion-safe:not-inert:duration-(--astra-spring-duration) ` +
  "astra:motion-safe:not-inert:ease-(--astra-spring-easing)";

/** Clipped even when open, because browsers cannot animate from or to `none`. The margin leaves room for the shadow. */
export const reveal = `${reducedFade} astra:[clip-path:inset(calc(-1*var(--astra-reveal-margin)))]`;
