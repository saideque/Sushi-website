/**
 * Named motion presets — three easings + three durations, mirroring tokens.
 * Framer Motion `transition` objects only. Use these instead of inline numbers.
 */

export const ease = {
  out:   [0.22, 1, 0.36, 1],
  in:    [0.7, 0, 0.84, 0],
  inOut: [0.65, 0, 0.35, 1],
};

export const duration = {
  fast: 0.16,
  base: 0.32,
  slow: 0.62,
};

export const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.base, ease: ease.out } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.slow, ease: ease.out } },
};

export const stagger = (childDelay = 0.06) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: childDelay, delayChildren: 0.08 },
  },
});

export const drawerSlide = {
  enter: { x: 0, transition: { duration: duration.base, ease: ease.out } },
  exit:  { x: "100%", transition: { duration: duration.fast, ease: ease.in } },
};

export const overlayFade = {
  enter: { opacity: 1, transition: { duration: duration.base, ease: ease.out } },
  exit:  { opacity: 0, transition: { duration: duration.fast, ease: ease.in } },
};
