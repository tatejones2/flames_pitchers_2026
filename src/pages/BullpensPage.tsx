import { Link } from 'react-router-dom';
import { BullpenCard } from '../components/today/BullpenCard';
import { Page, Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePlayer } from '../context/PlayerContext';
import { fmt, todayISO } from '../lib/dates';
import { dash } from '../lib/format';
import s from './pages.module.css';
import b from './BullpensPage.module.css';

export default function BullpensPage() {
  const player = usePlayer();
  const today = todayISO();
  const pens = [...player.bullpens].sort((a, z) => a.date.localeCompare(z.date));
  const next = pens.find((p) => p.date >= today);
  // Mound days without a detailed plan (e.g. a short box) show as "pre-pen" items.
  const prePens = player.schedule.filter((d) => d.throw.type === 'bullpen' && d.throw.bullpenId == null);
  const total = pens.reduce((a, p) => a + p.count, 0);

  return (
    <Page>
      <Reveal className={`band ${s.intro}`}>
        <span className={`label ${s.kicker}`}>Mound work</span>
        <h1 className={`hero-num ${s.title}`}>Bullpens</h1>
        <p className={s.lede}>
          <span className="num">{pens.length}</span> pens · <span className="num">{total}</span> planned pitches
          {next && (
            <>
              {' '}
              · Next: <strong>Bullpen #{next.id}</strong>, {fmt(next.date, 'EEE MMM d')}
            </>
          )}
        </p>
      </Reveal>

      {prePens.length > 0 && (
        <Reveal as="section" className={`${s.section} band-sky zone`}>
          <SectionHeader num="00" kicker="Pre-pen" title="Before the first pen" />
          {prePens.map((d) => (
            <Link key={d.date} to={`/${player.id}/today?date=${d.date}`} className={b.pre}>
              <span className="label">{fmt(d.date, 'EEE · MMM d')}</span>
              <span className={b.preName}>{d.throw.name}</span>
              <span className={b.preFigs}>
                {[d.throw.dist, d.throw.int && dash(d.throw.int), d.throw.amt].filter(Boolean).join(' · ')}
              </span>
              <span className={b.preNote}>No detailed plan →</span>
            </Link>
          ))}
        </Reveal>
      )}

      <Reveal as="section" className={s.section}>
        <SectionHeader num="01" kicker="Plans" title="Bullpen plans" />
        <div className={b.list}>
          {pens.map((p) => (
            <BullpenCard
              key={p.id}
              plan={p}
              highlight={p === next}
              status={p === next ? 'next' : p.date < today ? 'past' : 'future'}
            />
          ))}
        </div>
      </Reveal>
    </Page>
  );
}
