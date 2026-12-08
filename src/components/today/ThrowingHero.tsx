import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { THROWING_FOOTNOTE } from '../../data/shared/teamGoals';
import { fmt } from '../../lib/dates';
import { useDone } from '../../lib/done';
import { dash, splitNum } from '../../lib/format';
import { getBullpen, isTBD, isThrowDay, nextThrow } from '../../lib/schedule';
import { THROW_COLORS } from '../../lib/theme';
import type { Player, ScheduleDay } from '../../types/player';
import { Checkbox } from '../ui/Checkbox';
import { BullpenCard } from './BullpenCard';
import s from './ThrowingHero.module.css';

interface Props {
  player: Player;
  day: ScheduleDay;
  direction: number; // +1 next, -1 prev, 0 jump
  preview?: boolean;
}

export function ThrowingHero({ player, day, direction, preview }: Props) {
  const reduce = useReducedMotion();
  const [showPen, setShowPen] = useState(false);
  const [done, setDone] = useDone(player.id, day.date, 'throw');
  const t = day.throw;
  const tbd = isTBD(day);
  const colors = THROW_COLORS[tbd ? 'off' : t.type];
  const plan = getBullpen(player, t.bullpenId);
  const next = t.type === 'off' ? nextThrow(player, day.date) : null;

  const dx = reduce ? 0 : 48;
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d === 0 ? 0 : d * dx }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d === 0 ? 0 : -d * dx }),
  };

  return (
    <section
      className={s.hero}
      data-type={tbd ? 'tbd' : t.type}
      style={{ background: colors.bg, color: colors.fg, ['--sub' as string]: colors.sub }}
      aria-label="Throwing"
    >
      <div className={s.top}>
        <span className={`label ${s.label}`}>{preview ? '01 / Throwing · Day 1 preview' : '01 / Throwing'}</span>
        {isThrowDay(day) && !preview && <Checkbox checked={done} onChange={setDone} label="Mark throwing done" tone={t.type === 'other' ? 'ink' : 'light'} />}
      </div>

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={day.date}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {t.type === 'off' ? (
            <div className={s.offWrap}>
              {tbd ? (
                <>
                  <h1 className={s.name}>No plan posted</h1>
                  <p className={s.lede}>Check with staff.</p>
                </>
              ) : (
                <>
                  <h1 className={`hero-num ${s.off}`}>OFF</h1>
                  {day.note && <p className={s.holiday}>{day.note}</p>}
                </>
              )}
              {next && (
                <Link to={`?date=${next.date}`} className={s.next}>
                  <span className="label">Next throw</span>
                  <span>
                    {fmt(next.date, 'EEE MMM d')} — {next.throw.name} →
                  </span>
                </Link>
              )}
            </div>
          ) : t.type === 'event' ? (
            <div>
              <h1 className={`hero-num ${s.event}`}>{t.name.toUpperCase()}</h1>
              <p className={s.lede}>Game day. Compete.</p>
            </div>
          ) : (
            <div>
              <h1 className={s.name}>{t.name}</h1>
              {t.type === 'none' && <p className={s.lede}>Rest the arm. Add-ons below still apply.</p>}

              {plan ? (
                <div className={s.figs}>
                  <Fig label="Pitches" big={String(plan.count)} unit={plan.sets ? `${plan.sets} sets` : 'pitches'} wide />
                  <Fig label="Int" {...splitObj(t.int)} />
                  <Fig label="Dist" big={null} unit={t.dist ?? 'Mound'} />
                </div>
              ) : (
                (t.dist || t.int || t.amt) && (
                  <div className={s.figs}>
                    <Fig label="Dist" {...splitObj(t.dist)} />
                    <Fig label="Int" {...splitObj(t.int)} />
                    <Fig label="Amt" {...splitObj(t.amt)} wide />
                  </div>
                )
              )}

              {plan && (
                <div className={s.penRow}>
                  <p className={`num ${s.mixLine}`}>
                    {plan.mix.map((m) => (
                      <span key={m.pitch}>
                        {m.pitch} <b>{m.count === 'Choice' ? '—' : m.count}</b>
                      </span>
                    ))}
                    <span>
                      Windup <b>{plan.windup}</b> / Stretch <b>{plan.stretch}</b>
                    </span>
                  </p>
                  <button type="button" className={s.penBtn} onClick={() => setShowPen((v) => !v)} aria-expanded={showPen}>
                    {showPen ? 'Hide bullpen plan ↑' : 'View bullpen plan →'}
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {plan && showPen && (
          <motion.div
            key="pen"
            className={s.penWrap}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <BullpenCard plan={plan} compact />
          </motion.div>
        )}
      </AnimatePresence>

      {(t.type === 'longToss' || t.type === 'other') && <p className={s.foot}>{THROWING_FOOTNOTE}</p>}
    </section>
  );
}

function splitObj(v?: string) {
  const [big, unit] = splitNum(v);
  return { big, unit: big ? unit : dash(unit) };
}

function Fig({ label, big, unit, wide }: { label: string; big: string | null; unit: string; wide?: boolean }) {
  return (
    <div className={`${s.fig} ${wide ? s.figWide : ''}`}>
      <span className={`label ${s.label}`}>{label}</span>
      {big ? (
        <p className={s.figVal}>
          <span className={`hero-num ${s.big}`}>{big}</span>
          {unit && <span className={s.unit}>{unit}</span>}
        </p>
      ) : (
        <p className={s.figText}>{unit || '—'}</p>
      )}
    </div>
  );
}
