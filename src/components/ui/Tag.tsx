import type { ReactNode } from 'react';
import s from './Tag.module.css';

export type TagKind = 'armCare' | 'drill' | 'medBall' | 'tool' | 'accent' | 'outline';

export function Tag({ kind, children, title }: { kind: TagKind; children: ReactNode; title?: string }) {
  return (
    <span className={`${s.tag} ${s[kind]}`} title={title}>
      {children}
    </span>
  );
}
