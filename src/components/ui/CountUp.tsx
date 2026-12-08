import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/**
 * Counts a formatted stat (e.g. "64.1%", ".264", "18.1", "5,633") up from 0
 * when it scrolls into view. Prefix/suffix and decimals are preserved.
 */
export function CountUp({ value, duration = 0.6 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const m = /^([^\d.\-−]*)([−-]?)(\d[\d,]*)?(\.(\d+))?(.*)$/.exec(value);
  const parsable = !!m && (m[3] != null || m[5] != null);
  const [display, setDisplay] = useState(parsable && !reduce ? format(0) : value);

  function format(n: number): string {
    if (!m) return value;
    const decimals = m[5]?.length ?? 0;
    const intPart = m[3] ?? '';
    let body = n.toFixed(decimals);
    if (!intPart && body.startsWith('0')) body = body.slice(1); // ".264" style
    if (intPart.includes(',')) body = Number(body).toLocaleString('en-US', { minimumFractionDigits: decimals });
    return `${m[1]}${m[2]}${body}${m[6]}`;
  }

  useEffect(() => {
    if (!parsable || reduce || !inView || !m) {
      setDisplay(value);
      return;
    }
    const target = parseFloat(`${(m[3] ?? '0').replace(/,/g, '')}.${m[5] ?? '0'}`);
    const ctl = animate(0, target, {
      duration,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => setDisplay(format(v)),
      onComplete: () => setDisplay(value),
    });
    return () => ctl.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="num" aria-label={value}>
      {display}
    </span>
  );
}
