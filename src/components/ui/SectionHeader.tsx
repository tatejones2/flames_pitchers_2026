import type { ReactNode } from 'react';
import s from './SectionHeader.module.css';

interface Props {
  num?: string;
  title: string;
  kicker?: string;
  aside?: ReactNode;
  size?: 'lg' | 'md';
}

/** Swiss section header: hairline rule, numbered label, big flush-left title. */
export function SectionHeader({ num, title, kicker, aside, size = 'lg' }: Props) {
  return (
    <header className={`${s.root} ${size === 'md' ? s.md : ''}`}>
      <div className={s.label}>
        <span className="label">
          {num && <span className={s.num}>{num} / </span>}
          {kicker ?? title}
        </span>
      </div>
      <div className={s.main}>
        <h2 className={s.title}>{title}</h2>
        {aside && <div className={s.aside}>{aside}</div>}
      </div>
    </header>
  );
}
