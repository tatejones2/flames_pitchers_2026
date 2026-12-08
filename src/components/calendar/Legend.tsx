import { THROW_COLORS } from '../../lib/theme';
import { Tag } from '../ui/Tag';
import s from './Calendar.module.css';

const ITEMS = [
  { type: 'bullpen', label: 'Bullpen / Short Box' },
  { type: 'longToss', label: 'Long Toss' },
  { type: 'other', label: 'Other Throwing' },
  { type: 'none', label: 'No Throwing' },
  { type: 'event', label: 'Intrasquad' },
  { type: 'off', label: 'Off' },
] as const;

export function Legend() {
  return (
    <div className={s.legend}>
      <ul>
        {ITEMS.map((i) => (
          <li key={i.type}>
            <span className={s.sw} style={{ background: THROW_COLORS[i.type].bg, outline: i.type === 'off' ? '1px solid var(--c-grey-300)' : undefined }} />
            {i.label}
          </li>
        ))}
      </ul>
      <ul>
        <li><span className="label">Add-ons</span></li>
        <li><Tag kind="armCare">Arm Care</Tag></li>
        <li><Tag kind="drill">Drill Set</Tag></li>
        <li><Tag kind="medBall">Med Ball</Tag></li>
      </ul>
    </div>
  );
}
