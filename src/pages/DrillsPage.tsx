import { Link } from 'react-router-dom';
import { DateChips } from '../components/ui/DateChips';
import { Page, Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePlayer } from '../context/PlayerContext';
import { TOOL_GUIDE, TOOL_ORDER } from '../data/shared/drills';
import { getLibrary } from '../lib/routines';
import { datesFor } from '../lib/schedule';
import s from './pages.module.css';
import d from './DrillsPage.module.css';

export default function DrillsPage() {
  const player = usePlayer();
  const sets = getLibrary(player).drills;
  const emphasis = player.report?.building?.drillEmphasis ?? [];
  const allDrills = Object.values(sets).flatMap((set) => set.exercises);
  const drillsFor = (code: string) => [...new Set(allDrills.filter((e) => e.tool === code).map((e) => e.name))];
  const tools = TOOL_ORDER.filter((code) => drillsFor(code).length > 0);

  return (
    <Page>
      <Reveal className={`band ${s.intro}`}>
        <span className={`label ${s.kicker}`}>Program library</span>
        <h1 className={`hero-num ${s.title}`}>Drills</h1>
        {emphasis.length > 0 && (
          <div className={d.emph}>
            <span className="label">Drill emphasis</span>
            <ul className={s.bullets}>
              {emphasis.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>

      <Reveal as="section" className={s.section}>
        <SectionHeader num="01" kicker="Weekly set organization" title="Drill sets" />
        <div className={s.cols3}>
          {Object.values(sets).map((set) => (
            <article key={set.id} className={d.set}>
              <p className={`num ${d.idx}`}>{set.id.padStart(2, '0')}</p>
              <h3 className={d.setTitle}>
                Day {set.id} <span>· {set.exercises.length} drills</span>
              </h3>
              <table className={d.table}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Drill</th>
                    <th>Tool</th>
                    <th className={d.r}>Sets × Reps</th>
                  </tr>
                </thead>
                <tbody>
                  {set.exercises.map((ex, i) => (
                    <tr key={i}>
                      <td className="num">{i + 1}</td>
                      <td>{ex.name}</td>
                      <td>{ex.tool && <a href={`#tool-${ex.tool}`} onClick={(e) => { e.preventDefault(); document.getElementById(`tool-${ex.tool}`)?.scrollIntoView({ behavior: 'smooth' }); }} className={d.tool}>{ex.tool}</a>}</td>
                      <td className={`num ${d.r}`}>{ex.rx}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <DateChips playerId={player.id} dates={datesFor(player, 'drillSet', set.id)} />
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className={`${s.section} band-tint zone`}>
        <SectionHeader num="02" kicker="Tool guide" title="Tools" />
        <div className={d.tools}>
          {tools.map((code) => {
            const t = TOOL_GUIDE[code];
            return (
              <article key={code} id={`tool-${code}`} className={d.toolRow}>
                <div className={d.toolHead}>
                  <p className={d.code}>{t.code}</p>
                  <p className={d.toolName}>{t.name}</p>
                </div>
                <div>
                  <p className="label">Drills</p>
                  <p className={d.drillNames}>{drillsFor(code).join(' · ')}</p>
                </div>
                <ul className={s.bullets}>
                  {t.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className={s.note}>
          Drill sets show up as add-ons on the <Link to={`/${player.id}/calendar`} style={{ textDecoration: 'underline' }}>calendar</Link>.
        </p>
      </Reveal>
    </Page>
  );
}
