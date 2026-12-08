import type { ReactNode } from 'react';
import type { Routine } from '../../types/player';
import { RoutineList } from '../today/RoutineList';
import { DateChips } from './DateChips';
import s from './RoutineBlock.module.css';

interface Props {
  index: string;
  title: ReactNode;
  subtitle?: ReactNode;
  routine: Routine;
  dates: string[];
  playerId: string;
  numbered?: boolean;
  accent?: string;
}

export function RoutineBlock({ index, title, subtitle, routine, dates, playerId, numbered, accent = 'var(--c-navy)' }: Props) {
  return (
    <article className={s.block} style={{ borderTopColor: accent }}>
      <p className={`num ${s.idx}`}>{index}</p>
      <h3 className={s.title}>{title}</h3>
      {subtitle && <p className={s.sub}>{subtitle}</p>}
      <RoutineList exercises={routine.exercises} numbered={numbered} />
      <DateChips playerId={playerId} dates={dates} />
    </article>
  );
}
