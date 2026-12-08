import type { BuildingItem } from '../../types/player';
import s from './Report.module.css';

export function PriorityList({ title, kicker, items, tone }: { title: string; kicker: string; items: BuildingItem[]; tone: 'ink' | 'accent' | 'grey' }) {
  return (
    <div className={`${s.prio} ${s['prio_' + tone]}`}>
      <p className={s.prioTitle}>{title}</p>
      <p className="label">{kicker}</p>
      <ol>
        {items.map((it, i) => (
          <li key={it.title}>
            <span className={`num ${s.prioNum}`}>{i + 1}</span>
            <div>
              <p className={s.prioItem}>{it.title}</p>
              <p className={s.prioText}>{it.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
