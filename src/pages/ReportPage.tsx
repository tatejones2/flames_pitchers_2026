import { ForceTimeline } from '../components/report/ForceTimeline';
import { MovementMap } from '../components/report/MovementMap';
import { PitchCard } from '../components/report/PitchCard';
import { PriorityList } from '../components/report/PriorityList';
import rs from '../components/report/Report.module.css';
import { StatTable } from '../components/report/StatTable';
import { StatTile } from '../components/report/StatTile';
import { StrikeChart } from '../components/report/StrikeChart';
import { CountUp } from '../components/ui/CountUp';
import { Page, Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePlayer } from '../context/PlayerContext';
import { isDarkPitchColor, pitchColors } from '../lib/theme';
import s from './pages.module.css';
import r from './ReportPage.module.css';

export default function ReportPage() {
  const player = usePlayer();
  const rep = player.report;
  const PITCH_COLORS = pitchColors(player);
  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <Page>
      {/* 1. Header block */}
      <Reveal className={`band ${r.head}`}>
        <span className="label">Individual Pitcher Report · {player.season}</span>
        <h1 className={`hero-num ${r.name}`}>{player.name.toUpperCase()}</h1>
        <p className={r.bio}>
          {player.position} · {player.height} / {player.weight} · <span className={r.jersey}>#{player.number}</span>
        </p>
        {rep?.summary && (
          <dl className={r.summary}>
            <div>
              <dt>Outings</dt>
              <dd><CountUp value={String(rep.summary.outings)} /></dd>
            </div>
            <div>
              <dt>IP</dt>
              <dd><CountUp value={rep.summary.ip} /></dd>
            </div>
            <div>
              <dt>Pitches</dt>
              <dd><CountUp value={String(rep.summary.pitches)} /></dd>
            </div>
            <div>
              <dt>Arsenal</dt>
              <dd className={r.arsenal}>
                {rep.summary.arsenal.map((p) => (
                  <span key={p} className={r.pitchChip} style={{ borderColor: isDarkPitchColor(PITCH_COLORS[p]) ? 'var(--c-paper)' : PITCH_COLORS[p] }}>{p}</span>
                ))}
              </dd>
            </div>
          </dl>
        )}
      </Reveal>

      {!rep && <Reveal className={s.empty}>No report posted for this player yet.</Reveal>}

      {/* 2. Snapshot */}
      {(rep?.snapshot || rep?.strikeByOuting) && (
        <Reveal as="section" className={s.section}>
          <SectionHeader num={num()} kicker="Fall performance" title="Fall performance snapshot" aside="Mine vs. staff standard vs. NCAA 2026 average" />
          {rep.snapshot && <StatTable rows={rep.snapshot} />}
          {rep.strikeByOuting && (
            <div className={r.chartWrap}>
              <StrikeChart points={rep.strikeByOuting.points} standard={rep.strikeByOuting.standard} />
            </div>
          )}
        </Reveal>
      )}

      {/* 3. Stat profile */}
      {rep?.statProfile && (
        <Reveal as="section" className={`${s.section} band-tint zone`}>
          <SectionHeader num={num()} kicker="Stat profile" title="Detailed stat profile" />
          {rep.statProfile.groups.map((g) => (
            <div key={g.title} className={r.group}>
              <h3 className={r.groupTitle}>{g.title}</h3>
              <div className={`${rs.tiles} ${rs.tiles6}`}>
                {g.stats.map((st) => (
                  <StatTile key={st.label} stat={st} />
                ))}
              </div>
            </div>
          ))}
          {rep.statProfile.footnote && <p className="footnote">{rep.statProfile.footnote}</p>}
        </Reveal>
      )}

      {/* 4. Outing log */}
      {rep?.outings && (
        <Reveal as="section" className={s.section}>
          <SectionHeader num={num()} kicker="Outing log" title="Outing log" />
          {rep.outings.tables.map((t) => (
            <div key={t.title} className={r.group}>
              <h3 className={r.groupTitle}>{t.title}</h3>
              <div className={r.scroll} tabIndex={0} role="region" aria-label={t.title}>
                <table className={r.table}>
                  <thead>
                    <tr>
                      <th className={r.sticky}>Date</th>
                      {t.columns.map((c) => (
                        <th key={c}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.rows.map((row) => (
                      <tr key={row.date}>
                        <th className={r.sticky} scope="row">{row.date}</th>
                        {row.values.map((v, i) => (
                          <td key={i}>{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                  {t.totals && (
                    <tfoot>
                      <tr>
                        <th className={r.sticky} scope="row">{t.totals.label}</th>
                        {t.totals.values.map((v, i) => (
                          <td key={i}>{v}</td>
                        ))}
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>
          ))}
          {rep.outings.footnote && <p className="footnote">{rep.outings.footnote}</p>}
        </Reveal>
      )}

      {/* 5. Arsenal */}
      {rep?.arsenal && (
        <Reveal as="section" className={`${s.section} band-sky zone`}>
          <SectionHeader num={num()} kicker="Arsenal" title="Arsenal + pitch shapes" />
          <div className={rs.pitches}>
            {rep.arsenal.map((p) => (
              <PitchCard key={p.code} pitch={p} />
            ))}
          </div>
          <div className={r.mapRow}>
            <div className={r.map}>
              <p className="label">Pitch movement map</p>
              <MovementMap pitches={rep.arsenal} />
            </div>
            {rep.coachNotes && (
              <div className={r.notes}>
                <div>
                  <p className="label">Best current weapon</p>
                  <p>{rep.coachNotes.bestWeapon}</p>
                </div>
                <div>
                  <p className="label">Biggest opportunity</p>
                  <p>{rep.coachNotes.biggestOpportunity}</p>
                </div>
                <div>
                  <p className="label">Offseason shape target</p>
                  <p>{rep.coachNotes.shapeTarget}</p>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      )}

      {/* 6. Pitch profiles */}
      {rep?.pitchProfiles && (
        <Reveal as="section" className={s.section}>
          <SectionHeader num={num()} kicker="Pitch profiles" title="Individual pitch profiles" />
          <div className={r.profiles}>
            {rep.pitchProfiles.map((p) => (
              <article key={p.code} className={r.profile} style={{ borderTopColor: PITCH_COLORS[p.code] }}>
                <h3 className={r.profileTitle}>
                  {p.name} <span>{p.code}</span>
                </h3>
                <dl className={r.metrics}>
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <dt>{m.label}</dt>
                      <dd className="num">{m.value}</dd>
                    </div>
                  ))}
                </dl>
                {p.splits && (
                  <table className={r.splits}>
                    <thead>
                      <tr>
                        <th>Split</th>
                        <th>RHH</th>
                        <th>LHH</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.keys(p.splits.rhh).map((k) => (
                        <tr key={k}>
                          <th scope="row">{k}</th>
                          <td>{p.splits!.rhh[k]}</td>
                          <td>{p.splits!.lhh[k]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </article>
            ))}
          </div>
        </Reveal>
      )}

      {/* 7. Mound force */}
      {rep?.moundForce && (
        <Reveal as="section" className={`${s.section} band-tint zone`}>
          <SectionHeader num={num()} kicker="Mound force" title="Mound force profile" />
          <p className="footnote">{rep.moundForce.source}</p>
          <div className={r.forceTop}>
            <dl className={r.body}>
              {rep.moundForce.body.map((b) => (
                <div key={b.label}>
                  <dt className="label">{b.label}</dt>
                  <dd className="num">{b.value}</dd>
                </div>
              ))}
            </dl>
            <div className={r.unweight}>
              <p className="label">Unweighting</p>
              <p className={`hero-num ${r.unweightVal}`}>
                {rep.moundForce.unweighting.lb} <span>· {rep.moundForce.unweighting.pct}</span>
              </p>
              <p className={r.unweightText}>{rep.moundForce.unweighting.text}</p>
            </div>
          </div>
          <ForceTimeline phases={rep.moundForce.phases} />
          <div className={r.forceBottom}>
            <div>
              <p className="label">How to read it</p>
              <ul className={r.read}>
                {rep.moundForce.howToRead.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div className={r.bucket}>
              <p className="label">Mound force bucket</p>
              <p className={`hero-num ${r.bucketName}`}>{rep.moundForce.bucket.name.toUpperCase()}</p>
              <p className={r.bucketText}>{rep.moundForce.bucket.text}</p>
            </div>
          </div>
        </Reveal>
      )}

      {/* 8. Building */}
      {rep?.building && (
        <Reveal as="section" className={`${s.section} band-sky zone`}>
          <SectionHeader num={num()} kicker="Development" title="What we are building" />
          <div className={s.cols3}>
            <PriorityList title="Keep" kicker="Protect effective traits" items={rep.building.keep} tone="ink" />
            <PriorityList title="Improve" kicker="Two or three priorities" items={rep.building.improve} tone="accent" />
            <PriorityList title="Avoid" kicker="Likely failure modes" items={rep.building.avoid} tone="grey" />
          </div>
          <div className={`${s.cols2} ${r.emph}`}>
            {rep.building.throwingEmphasis.length > 0 && (
              <div>
                <p className={s.refTitle}>Throwing emphasis</p>
                <ul className={s.bullets}>
                  {rep.building.throwingEmphasis.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
            {rep.building.drillEmphasis.length > 0 && (
              <div>
                <p className={s.refTitle}>Drill emphasis</p>
                <ul className={s.bullets}>
                  {rep.building.drillEmphasis.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      )}
    </Page>
  );
}
