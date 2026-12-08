import { useCallback, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AddOnCard } from '../components/today/AddOnCard';
import { DateNavigator } from '../components/today/DateNavigator';
import { ProgramProgress } from '../components/today/ProgramProgress';
import { ThrowingHero } from '../components/today/ThrowingHero';
import { UpcomingStrip } from '../components/today/UpcomingStrip';
import { Page, Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePlayer } from '../context/PlayerContext';
import { daysBetween, fmt, isValidISO, shiftISO, todayISO } from '../lib/dates';
import { getArmCare, getDrillSet, getMedBall } from '../lib/routines';
import { dayNumber, getDay, programStatus, totalDays, upcoming, weekNumber } from '../lib/schedule';
import s from './TodayPage.module.css';

export default function TodayPage() {
  const player = usePlayer();
  const [params, setParams] = useSearchParams();
  const today = todayISO();
  const qd = params.get('date');
  const date = isValidISO(qd) ? qd : today;

  // Direction of travel for the hero slide: +1 forward, -1 back.
  const prevDate = useRef(date);
  const direction = date > prevDate.current ? 1 : date < prevDate.current ? -1 : 0;
  useEffect(() => {
    prevDate.current = date;
  }, [date]);

  const go = useCallback(
    (iso: string) => {
      const next = new URLSearchParams(params);
      if (iso === todayISO()) next.delete('date');
      else next.set('date', iso);
      setParams(next, { replace: true });
    },
    [params, setParams],
  );

  // Keyboard: ← / → change day, T jumps to today.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || ['INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName)) return;
      if (e.key === 'ArrowLeft') go(shiftISO(date, -1));
      else if (e.key === 'ArrowRight') go(shiftISO(date, 1));
      else if (e.key === 't' || e.key === 'T') go(todayISO());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [date, go]);

  // Swipe left/right on touch devices.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if ((e.target as HTMLElement).closest('[data-noswipe]')) return;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(shiftISO(date, dx < 0 ? 1 : -1));
  };

  const status = programStatus(player, date);
  const shownDate = status === 'before' ? player.program.start : date;
  const day = status === 'after' ? null : getDay(player, shownDate);
  const meta =
    status === 'during'
      ? `Week ${weekNumber(player, date)} · Day ${dayNumber(player, date)} of ${totalDays(player)}`
      : status === 'before'
        ? 'Before program'
        : 'Program complete';

  const report = player.report;
  const cues = [...(report?.building?.throwingEmphasis ?? []), ...(report?.building?.drillEmphasis ?? [])];
  const cueOfDay = cues.length ? cues[Math.abs(daysBetween(player.program.start, date)) % cues.length] : null;

  return (
    <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <Page>
        <Reveal>
          <DateNavigator
            date={date}
            today={today}
            meta={meta}
            onPrev={() => go(shiftISO(date, -1))}
            onNext={() => go(shiftISO(date, 1))}
            onToday={() => go(todayISO())}
            onJump={go}
          />
        </Reveal>

        {status === 'before' && (
          <Reveal className={s.banner}>
            <p className="label">Countdown</p>
            <p className={s.bannerText}>
              Program starts in <span className="num">{daysBetween(date, player.program.start)}</span>{' '}
              {daysBetween(date, player.program.start) === 1 ? 'day' : 'days'} —{' '}
              {fmt(player.program.start, 'EEE MMM d')}
            </p>
          </Reveal>
        )}

        {status === 'after' ? (
          <Reveal className={s.complete}>
            <p className="label">{player.program.title}</p>
            <h1 className="hero-num">
              Offseason program <span>complete.</span>
            </h1>
            <p className={s.completeSub}>
              {fmt(player.program.start, 'MMM d, yyyy')} – {fmt(player.program.end, 'MMM d, yyyy')} · {totalDays(player)} days
            </p>
            <div className={s.completeLinks}>
              {report && <Link to={`/${player.id}/report`}>Fall report →</Link>}
              <Link to={`/${player.id}/goals`}>Goals + progress →</Link>
              <Link to={`/${player.id}/calendar`}>Full calendar →</Link>
            </div>
          </Reveal>
        ) : day ? (
          <>
            <Reveal>
              <ThrowingHero player={player} day={day} direction={direction} preview={status === 'before'} />
            </Reveal>

            <Reveal className={s.addons}>
              <AddOnCard
                key={`ac-${shownDate}`}
                num="02"
                label="Arm Care"
                tag="armCare"
                routine={getArmCare(player, day.armCare)}
                playerId={player.id}
                date={shownDate}
                block="armCare"
                link={<Link to={`/${player.id}/arm-care`}>All routines →</Link>}
              />
              <AddOnCard
                key={`ds-${shownDate}`}
                num="03"
                label="Drill Set"
                tag="drill"
                routine={getDrillSet(player, day.drillSet)}
                heading={
                  day.drillSet ? (
                    <>
                      Day {day.drillSet} · {getDrillSet(player, day.drillSet)?.exercises.length} drills
                      <small>Tap a tool tag for its guide</small>
                    </>
                  ) : undefined
                }
                playerId={player.id}
                date={shownDate}
                block="drillSet"
                link={<Link to={`/${player.id}/drills`}>Drill plan →</Link>}
              />
              <AddOnCard
                key={`mb-${shownDate}`}
                num="04"
                label="Med Ball"
                tag="medBall"
                routine={getMedBall(player, day.medBall)}
                heading={
                  day.medBall
                    ? `${getMedBall(player, day.medBall)?.title} · ${getMedBall(player, day.medBall)?.subtitle}`
                    : undefined
                }
                playerId={player.id}
                date={shownDate}
                block="medBall"
                link={<Link to={`/${player.id}/med-ball`}>Med ball →</Link>}
              />
            </Reveal>
          </>
        ) : (
          <Reveal className={s.complete}>
            <h1 className="hero-num">No plan for this date.</h1>
          </Reveal>
        )}

        {status !== 'after' && (
          <>
            <Reveal className={`${s.block} band zone`} as="section">
              <SectionHeader num="05" kicker="Coming up" title="Next 6 days" size="md" />
              <div data-noswipe>
                <UpcomingStrip days={upcoming(player, status === 'before' ? shiftISO(player.program.start, -1) : date, 6)} />
              </div>
            </Reveal>

            <Reveal className={`${s.block} band-sky zone`} as="section">
              <SectionHeader
                num="06"
                kicker="Program"
                title={player.program.title}
                aside={`${fmt(player.program.start, 'MMM d')} – ${fmt(player.program.end, 'MMM d')}`}
                size="md"
              />
              <ProgramProgress player={player} date={date} />
            </Reveal>
          </>
        )}

        {cues.length > 0 && (
          <Reveal className={`${s.block} band-tint zone`} as="section">
            <SectionHeader num={status === 'after' ? '01' : '07'} kicker="Focus" title="Today’s cue" size="md" />
            <div className={s.focus}>
              <p className={s.cue}>
                <span aria-hidden>“</span>
                {cueOfDay}
                <span aria-hidden>”</span>
              </p>
              <div className={s.cueLists}>
                {report?.building?.throwingEmphasis?.length ? (
                  <div>
                    <p className="label">Throwing emphasis</p>
                    <ul>
                      {report.building.throwingEmphasis.map((c) => (
                        <li key={c} className={c === cueOfDay ? s.cueOn : undefined}>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {report?.building?.drillEmphasis?.length ? (
                  <div>
                    <p className="label">Drill emphasis</p>
                    <ul>
                      {report.building.drillEmphasis.map((c) => (
                        <li key={c} className={c === cueOfDay ? s.cueOn : undefined}>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>
        )}
      </Page>
    </div>
  );
}
