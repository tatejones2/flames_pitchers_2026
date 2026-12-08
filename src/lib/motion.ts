import type { Variants } from 'framer-motion';

export const EASE = [0.2, 0.8, 0.2, 1] as const;

export const pageVariants = (reduce: boolean): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: reduce ? 0 : 0.04 } },
});

export const blockVariants = (reduce: boolean): Variants => ({
  hidden: { opacity: 0, y: reduce ? 0 : 12 },
  show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : 0.36, ease: EASE } },
});
