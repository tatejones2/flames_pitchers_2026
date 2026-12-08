import { Page, Reveal } from '../components/ui/Reveal';
import { RoutineBlock } from '../components/ui/RoutineBlock';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePlayer } from '../context/PlayerContext';
import { MED_BALL_INTRO, MED_BALL_LABEL } from '../data/shared/medBall';
import { getLibrary } from '../lib/routines';
import { datesFor } from '../lib/schedule';
import s from './pages.module.css';

export default function MedBallPage() {
  const player = usePlayer();
  const lib = getLibrary(player).medBall;
  return (
    <Page>
      <Reveal className={`band ${s.intro}`}>
        <span className={`label ${s.kicker}`}>Program library</span>
        <h1 className={`hero-num ${s.title}`}>Med Ball</h1>
        <p className={s.lede}>{MED_BALL_INTRO}</p>
      </Reveal>
      <Reveal as="section" className={s.section}>
        <SectionHeader num="01" kicker={MED_BALL_LABEL.split('|')[0].trim()} title={MED_BALL_LABEL} />
        <div className={s.cols3}>
          {Object.values(lib).map((r) => (
            <RoutineBlock
              key={r.id}
              index={r.id.padStart(2, '0')}
              title={r.title}
              subtitle={r.subtitle}
              routine={r}
              dates={datesFor(player, 'medBall', r.id)}
              playerId={player.id}
              accent="var(--c-sky)"
            />
          ))}
        </div>
      </Reveal>
    </Page>
  );
}
