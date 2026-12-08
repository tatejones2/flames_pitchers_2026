import type { ReactNode } from 'react';
import { useDone } from '../../lib/done';
import type { DoneBlock } from '../../lib/storage';
import type { Routine } from '../../types/player';
import { Checkbox } from '../ui/Checkbox';
import { Tag, type TagKind } from '../ui/Tag';
import s from './AddOnCard.module.css';
import { RoutineList } from './RoutineList';

interface Props {
  num: string;
  label: string;
  tag: TagKind;
  routine?: Routine;
  heading?: ReactNode;
  playerId: string;
  date: string;
  block: DoneBlock;
  link?: ReactNode;
}

export function AddOnCard({ num, label, tag, routine, heading, playerId, date, block, link }: Props) {
  const [done, setDone] = useDone(playerId, date, block);
  return (
    <section className={`${s.card} ${!routine ? s.empty : ''} ${done ? s.done : ''}`} data-kind={tag} aria-label={label}>
      <div className={s.top}>
        <span className="label">
          <span className={s.num}>{num} /</span> {label}
        </span>
        {routine && <Tag kind={tag}>{label}</Tag>}
      </div>
      {routine ? (
        <>
          <h3 className={s.title}>{heading ?? routine.title}</h3>
          <RoutineList exercises={routine.exercises} />
          <div className={s.foot}>
            <Checkbox checked={done} onChange={setDone} label={`Mark ${label} done`} />
            {link}
          </div>
        </>
      ) : (
        <p className={s.none}>None today</p>
      )}
    </section>
  );
}
