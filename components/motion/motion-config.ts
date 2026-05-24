export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;
export const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay,
      ease: EASE_PREMIUM,
    },
  }),
};

export const staggerContainerVariants = {
  hidden: {},
  visible: (stagger = 0.12) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.08 },
  }),
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_PREMIUM },
  },
};
