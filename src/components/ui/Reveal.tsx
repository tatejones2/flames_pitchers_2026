import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { blockVariants, pageVariants } from '../../lib/motion';

/** Page wrapper: staggers its <Reveal> children in on mount. */
export function Page({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = !!useReducedMotion();
  return (
    <motion.main
      id="main"
      className={`container ${className ?? ''}`}
      variants={pageVariants(reduce)}
      initial="hidden"
      animate="show"
    >
      {children}
    </motion.main>
  );
}

/** One grid block that fades up 12px as part of the page stagger. */
export function Reveal({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'section' }) {
  const reduce = !!useReducedMotion();
  const C = as === 'section' ? motion.section : motion.div;
  return (
    <C className={className} variants={blockVariants(reduce)}>
      {children}
    </C>
  );
}
