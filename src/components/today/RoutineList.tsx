import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { TOOL_GUIDE } from '../../data/shared/drills';
import type { Exercise } from '../../types/player';
import s from './RoutineList.module.css';

/** One exercise per row: name left, prescription right in tabular numerals, dotted leader between. */
export function RoutineList({ exercises, numbered }: { exercises: Exercise[]; numbered?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (open == null) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <ol className={s.list} ref={ref}>
      {exercises.map((ex, i) => {
        const guide = ex.tool ? TOOL_GUIDE[ex.tool] : undefined;
        return (
          <li key={`${ex.name}-${i}`} className={s.row}>
            {numbered && <span className={s.idx}>{i + 1}</span>}
            <span className={s.name}>{ex.name}</span>
            {guide && (
              <button
                type="button"
                className={`${s.tool} ${open === i ? s.toolOn : ''}`}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-label={`${guide.code}: ${guide.name}. Show tool guide`}
              >
                {guide.code}
              </button>
            )}
            <span className={s.leader} aria-hidden />
            {ex.rx && <span className={`${s.rx} num`}>{ex.rx}</span>}
            <AnimatePresence>
              {guide && open === i && (
                <motion.div
                  className={s.pop}
                  role="note"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                >
                  <p className={s.popTitle}>
                    <span>{guide.code}</span> {guide.name}
                  </p>
                  <ul>
                    {guide.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
