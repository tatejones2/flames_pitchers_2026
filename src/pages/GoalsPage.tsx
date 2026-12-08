import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { ProgressTable } from '../components/report/ProgressTable';
import { Page, Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePlayer } from '../context/PlayerContext';
import { ROAD_TO_OMAHA, TEAM_GOALS } from '../data/shared/teamGoals';
import s from './pages.module.css';
import g from './GoalsPage.module.css';

function RoadToOmaha() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const { legs, from, to, totalMiles } = ROAD_TO_OMAHA;
  const sum = legs.reduce((a, b) => a + b, 0);
  const stops = legs.reduce<number[]>((acc, l) => [...acc, acc[acc.length - 1] + l], [0]);

  return (
    <div className={g.road} ref={ref}>
      <div className={g.roadEnds}>
        <span>{from}</span>
        <span className={g.roadMiles}>
          ~<span className="num">{totalMiles.toLocaleString()}</span> mi
        </span>
        <span className={g.omaha}>{to}</span>
      </div>
      <div className={g.line}>
        <motion.span
          className={g.lineFill}
          initial={reduce ? false : { scaleX: 0 }}
          animate={inView || reduce ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
        />
        {stops.map((m, i) => (
          <motion.span
            key={i}
            className={`${g.stop} ${i === stops.length - 1 ? g.stopEnd : ''}`}
            style={{ left: `${(m / sum) * 100}%` }}
            initial={reduce ? false : { scale: 0 }}
            animate={inView || reduce ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.25, delay: reduce ? 0 : (m / sum) * 1.0 }}
          />
        ))}
      </div>
      <div className={g.legs}>
        {legs.map((l, i) => (
          <span key={i} style={{ left: `${((stops[i] + l / 2) / sum) * 100}%` }} className="num">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function GoalsPage() {
  const player = usePlayer();
  const rep = player.report;
  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <Page>
      <Reveal className={`band ${s.intro}`}>
        <span className={`label ${s.kicker}`}>{player.name} · {player.season}</span>
        <h1 className={`hero-num ${s.title}`}>Goals</h1>
      </Reveal>

      {rep?.progress && rep.progress.length > 0 && (
        <Reveal as="section" className={s.section}>
          <SectionHeader num={num()} kicker="Progress dashboard" title="Progress dashboard" aside="Baseline → target. Bars fill toward better." />
          <ProgressTable rows={rep.progress} />
        </Reveal>
      )}

      {rep?.goals && rep.goals.length > 0 && (
        <Reveal as="section" className={`${s.section} band-sky zone`}>
          <SectionHeader num={num()} kicker="Personal" title="Offseason personal goals" />
          <ol className={g.goals}>
            {rep.goals.map((goal, i) => (
              <li key={goal}>
                <span className={`num ${g.goalNum}`}>{i + 1}</span>
                <p className={g.goalText}>{goal}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      )}

      <Reveal as="section" className={`${s.section} band-tint zone`}>
        <SectionHeader num={num()} kicker="Team" title="Season team goals" />
        <ol className={g.team}>
          {TEAM_GOALS.map((t, i) => (
            <li key={t}>
              <span className={`num ${g.teamNum}`}>{String(i + 1).padStart(2, '0')}</span>
              {t}
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" className={`${s.section} band zone`}>
        <SectionHeader num={num()} kicker="The destination" title="Road to Omaha" />
        <RoadToOmaha />
      </Reveal>
    </Page>
  );
}
