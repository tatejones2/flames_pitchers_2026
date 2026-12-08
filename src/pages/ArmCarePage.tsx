import { Page, Reveal } from '../components/ui/Reveal';
import { RoutineBlock } from '../components/ui/RoutineBlock';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePlayer } from '../context/PlayerContext';
import { ARM_CARE_INTRO, ARM_CARE_PHASES, ARM_CARE_REFERENCE } from '../data/shared/armCare';
import { getLibrary } from '../lib/routines';
import { datesFor } from '../lib/schedule';
import s from './pages.module.css';

export default function ArmCarePage() {
  const player = usePlayer();
  const lib = getLibrary(player).armCare;

  return (
    <Page>
      <Reveal className={`band ${s.intro}`}>
        <span className={`label ${s.kicker}`}>Program library</span>
        <h1 className={`hero-num ${s.title}`}>Arm Care</h1>
        <p className={s.lede}>{ARM_CARE_INTRO}</p>
      </Reveal>

      {ARM_CARE_PHASES.map((phase, pi) => (
        <Reveal key={phase.id} as="section" className={pi === 1 ? `${s.section} band-sky zone` : s.section}>
          <SectionHeader num={String(pi + 1).padStart(2, '0')} kicker={phase.title} title={`${phase.title} | ${phase.subtitle}`} />
          <div className={phase.routines.length === 4 ? s.cols4 : s.cols3}>
            {phase.routines.map((id, i) => {
              const r = lib[id];
              if (!r) return null;
              return (
                <RoutineBlock
                  key={id}
                  index={String(i + 1).padStart(2, '0')}
                  title={r.title.replace(/^Phase \d · /, '')}
                  subtitle={`${r.exercises.length} exercises`}
                  routine={r}
                  dates={datesFor(player, 'armCare', id)}
                  playerId={player.id}
                  accent="var(--c-accent)"
                />
              );
            })}
          </div>
        </Reveal>
      ))}

      <Reveal as="section" className={`${s.section} band-tint zone`}>
        <SectionHeader num="03" kicker="Reference" title="Manuals + stability" />
        <div className={s.cols2}>
          <div className={s.refBox}>
            <h3 className={s.refTitle}>Manuals</h3>
            <ul className={s.plainList}>
              {ARM_CARE_REFERENCE.manuals.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div className={s.refBox}>
            <h3 className={s.refTitle}>Stability (Closed Chain)</h3>
            <ul className={s.plainList}>
              {ARM_CARE_REFERENCE.stability.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className={`${s.section} band-sky zone`}>
        <SectionHeader num="04" kicker="Reference" title="Exercise menu" aside={ARM_CARE_REFERENCE.menuNote} />
        <div className={s.cols3}>
          {ARM_CARE_REFERENCE.menu.map((g) => (
            <div key={g.title} className={s.refBox}>
              <h3 className={s.refTitle}>{g.title}</h3>
              <ul className={s.plainList} style={{ columns: 1 }}>
                {g.items.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Page>
  );
}
