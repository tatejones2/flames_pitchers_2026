import type {
  ArmCareId,
  DrillSetId,
  MedBallId,
  ScheduleDay,
  ThrowType,
} from '../../types/player';

/**
 * The standard 56-day staff calendar (Nov 23 → Jan 17). Players whose
 * packet matches it day for day share this table; others keep their own.
 */

/* ------------------------------------------------------------------ */
/* Schedule helpers — keep the table below readable, one row per day. */
/* ------------------------------------------------------------------ */

const GWYN = 'Get what you need';

type Row = [
  date: string,
  week: number,
  name: string,
  type: ThrowType,
  dist?: string,
  int?: string,
  amt?: string,
  armCare?: ArmCareId,
  drillSet?: DrillSetId,
  medBall?: MedBallId,
  extra?: { note?: string; bullpenId?: number },
];

const _ = undefined;

function day([date, week, name, type, dist, int, amt, armCare, drillSet, medBall, extra]: Row): ScheduleDay {
  return {
    date,
    week,
    throw: { name, type, dist, int, amt, bullpenId: extra?.bullpenId },
    note: extra?.note,
    armCare,
    drillSet,
    medBall,
  };
}

const TBD = { note: 'tbd' };

const rows: Row[] = [
  // ---- Week 1 ----
  ['2026-11-23', 1, 'Light Catch', 'other', '60-75 ft', '50-60%', GWYN, 'p1-d1', 1, _],
  ['2026-11-24', 1, 'No Throwing', 'none', _, _, _, 'p1-d2', _, 1],
  ['2026-11-25', 1, 'Light Catch', 'other', '60-75 ft', '50-60%', GWYN, _, 2, 2],
  ['2026-11-26', 1, 'OFF', 'off', _, _, _, _, _, _, { note: 'Thanksgiving' }],
  ['2026-11-27', 1, 'Light Catch', 'other', '75 ft', '50-60%', GWYN, 'p1-d3', 3, _],
  ['2026-11-28', 1, 'No Throwing', 'none', _, _, _, 'p1-d4', _, 3],
  ['2026-11-29', 1, 'OFF', 'off'],
  // ---- Week 2 ----
  ['2026-11-30', 2, 'Build Up', 'other', '90 ft', '60-70%', '8-10 throws at max', 'p1-d1', 1, _],
  ['2026-12-01', 2, 'Range of Motion', 'other', '60-75 ft', '50-60%', GWYN, 'p1-d2', _, 1],
  ['2026-12-02', 2, 'OFF', 'off'],
  ['2026-12-03', 2, 'Build Up', 'other', '90-120 ft', '60-70%', '12-15 throws at max', 'p1-d3', 2, _],
  ['2026-12-04', 2, 'Recovery', 'other', '60-90 ft', '50%', GWYN, _, _, 2],
  ['2026-12-05', 2, 'Build Up', 'other', '120 ft', '75-80%', '10-12 throws at max', 'p1-d4', 3, _],
  ['2026-12-06', 2, 'OFF', 'off'],
  // ---- Week 3 ----
  ['2026-12-07', 3, 'Long Toss – Air', 'longToss', '150-180 ft', '75%', '8-10 throws at max', 'p1-d1', 1, _],
  ['2026-12-08', 3, 'Range of Motion', 'other', '60-90 ft', '50-60%', GWYN, _, _, 1],
  ['2026-12-09', 3, 'Long Toss – Air', 'longToss', '180-200 ft', '75-85%', '10-12 throws at max', 'p1-d2', 2, _],
  ['2026-12-10', 3, 'Range of Motion', 'other', '75-90 ft', '50-60%', GWYN, _, _, 2],
  ['2026-12-11', 3, 'Long Toss – Attack', 'longToss', '200+ ft', '85%', '6-8 throws at max + 6 pulldowns', 'p1-d3', 3, _],
  ['2026-12-12', 3, 'OFF', 'off'],
  ['2026-12-13', 3, 'Build Up', 'other', '90-120 ft', '70-75%', '8-10 throws at max', 'p1-d4', _, 3],
  // ---- Week 4 ----
  ['2026-12-14', 4, 'Long Toss – Air', 'longToss', '200-220+ ft', '75-85%', '10-12 throws at max', _, 1, _],
  ['2026-12-15', 4, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec1', _, 1],
  ['2026-12-16', 4, 'Long Toss – Attack', 'longToss', '220+ ft', '90%+ pulldowns', '10-12 at max + 8-10 pulldowns', 'p2-str1', _, _],
  ['2026-12-17', 4, 'Recovery', 'other', '60-90 ft', '50%', '8-10 throws at max', _, 3, _],
  ['2026-12-18', 4, 'Short Box', 'bullpen', 'Mound', '60-70%', '15 pitches', 'p2-str1', _, _],
  ['2026-12-19', 4, 'OFF', 'off'],
  ['2026-12-20', 4, 'Build Up', 'other', '90-120 ft', '70-75%', '8-10 throws at max', 'p2-rec2', _, 2],
  // ---- Week 5 ----
  ['2026-12-21', 5, 'Long Toss – Air', 'longToss', '225+ ft', '75-85%', '10-12 throws at max', _, 2, _],
  ['2026-12-22', 5, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec1', _, 1],
  ['2026-12-23', 5, 'Bullpen #1', 'bullpen', 'Mound', '75%', '20 pitches', 'p2-str1', _, _, { bullpenId: 1 }],
  ['2026-12-24', 5, 'OFF', 'off', _, _, _, _, _, _, { note: 'Christmas Eve' }],
  ['2026-12-25', 5, 'OFF', 'off', _, _, _, _, _, _, { note: 'Christmas' }],
  ['2026-12-26', 5, 'Long Toss – Attack', 'longToss', '250+ ft', '90%+ pulldowns', '10-12 at max + 8-10 pulldowns', 'p2-str1', 1, _],
  ['2026-12-27', 5, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec2', _, 2],
  // ---- Week 6 ----
  ['2026-12-28', 6, 'Recovery', 'other', '60-90 ft', '50%', GWYN, _, 3, _],
  ['2026-12-29', 6, 'Bullpen #2', 'bullpen', 'Mound', '80-85%', '20 pitches', 'p2-str1', _, _, { bullpenId: 2 }],
  ['2026-12-30', 6, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec1', _, 3],
  ['2026-12-31', 6, 'Build Up', 'other', '90-120 ft', '70-75%', '8-10 throws at max', _, 1, _],
  ['2027-01-01', 6, 'OFF', 'off', _, _, _, _, _, _, { note: 'New Year’s Day' }],
  ['2027-01-02', 6, 'Bullpen #3', 'bullpen', 'Mound', '90%', '25 pitches', 'p2-str1', _, _, { bullpenId: 3 }],
  ['2027-01-03', 6, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec2', _, 1],
  // ---- Week 7 ----
  ['2027-01-04', 7, 'Build Up', 'other', '90-120 ft', '70-75%', '8-10 throws at max', _, 2, _],
  ['2027-01-05', 7, 'Bullpen #4', 'bullpen', 'Mound', '75%', '15 pitches', 'p2-str1', _, _, { bullpenId: 4 }],
  ['2027-01-06', 7, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec1', _, 2],
  ['2027-01-07', 7, 'Long Toss – Attack', 'longToss', '250+ ft', '90%+ pulldowns', '6-8 at max + 5 pulldowns', _, 3, _],
  ['2027-01-08', 7, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec2', _, 3],
  ['2027-01-09', 7, 'Bullpen #5', 'bullpen', 'Mound', '90%+', '30 pitches (2 sets)', 'p2-str1', _, _, { bullpenId: 5 }],
  ['2027-01-10', 7, 'OFF', 'off'],
  // ---- Week 8 ----
  ['2027-01-11', 8, 'Long Toss – Air', 'longToss', '250+ ft', '75-85%', '10-12 throws at max', 'p2-str1', _, 1],
  ['2027-01-12', 8, 'No plan posted', 'off', _, _, _, _, _, _, TBD],
  ['2027-01-13', 8, 'No plan posted', 'off', _, _, _, _, _, _, TBD],
  ['2027-01-14', 8, 'No plan posted', 'off', _, _, _, _, _, _, TBD],
  ['2027-01-15', 8, 'Intrasquad #1', 'event'],
  ['2027-01-16', 8, 'Intrasquad #2', 'event'],
  ['2027-01-17', 8, 'Intrasquad #3', 'event'],
];

export const STANDARD_SCHEDULE: ScheduleDay[] = rows.map(day);
