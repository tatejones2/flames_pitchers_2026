export type ThrowType = 'bullpen' | 'longToss' | 'other' | 'none' | 'off' | 'event';

export interface ThrowPrescription {
  name: string; // "Long Toss – Air"
  type: ThrowType;
  dist?: string; // "150-180 ft" | "Mound"
  int?: string; // "75%"
  amt?: string; // "8-10 throws at max"
  bullpenId?: number; // links to a BullpenPlan
}

export type ArmCareId = 'p1-d1' | 'p1-d2' | 'p1-d3' | 'p1-d4' | 'p2-rec1' | 'p2-str1' | 'p2-rec2';
export type DrillSetId = 1 | 2 | 3;
export type MedBallId = 1 | 2 | 3;

export interface ScheduleDay {
  date: string; // "2026-12-08"
  week: number; // 1..8
  throw: ThrowPrescription;
  /** Free-text note such as a holiday name, or the literal 'tbd' for days with no plan posted. */
  note?: string;
  armCare?: ArmCareId;
  drillSet?: DrillSetId;
  medBall?: MedBallId;
}

export type DrillTool = 'CVB' | 'MB' | 'WB' | 'EXT' | 'VPX' | 'NF';

export interface Exercise {
  name: string;
  rx?: string;
  tool?: DrillTool;
}

export interface Routine {
  id: string;
  title: string;
  subtitle?: string;
  group?: string;
  exercises: Exercise[];
}

export interface BullpenPlan {
  id: number;
  date: string;
  count: number;
  countLabel?: string; // "30 (2 sets)"
  intensity: string;
  mix: { pitch: string; count: number | 'Choice' }[];
  windup: number;
  stretch: number;
  sets?: number;
  command: string[];
  intensityNotes: string[];
}

/* ---------------- Report ---------------- */

export interface SnapshotStat {
  stat: string;
  value: string;
  delta?: string;
  /** true = the delta is a good sign (green), false = needs work (red) */
  good?: boolean;
  staff?: string;
  ncaa?: string;
}

export interface StrikeByOuting {
  date: string;
  pct: number;
}

export interface StatTileData {
  label: string;
  value: string;
  rank?: number;
  of?: number;
}

export interface StatGroup {
  title: string;
  stats: StatTileData[];
}

export interface OutingTable {
  title: string;
  columns: string[];
  rows: { date: string; values: string[] }[];
  totals?: { label: string; values: string[] };
}

export interface ArsenalPitch {
  code: string; // "FB"
  name: string; // "Fastball"
  usage: string;
  count: number;
  velo: number;
  ivb: number;
  hb: number;
  strikePct: string;
  whiffPct: string;
}

export interface PitchProfile {
  code: string;
  name: string;
  metrics: { label: string; value: string }[];
  splits?: {
    rhh: Record<string, string>;
    lhh: Record<string, string>;
  };
}

export interface ForcePhase {
  num: string;
  title: string;
  headline: { label: string; value: string; sub?: string }[];
  detail: string[];
  definitions: string[];
}

export interface MoundForce {
  source: string;
  body: { label: string; value: string }[];
  unweighting: { lb: string; pct: string; text: string };
  phases: ForcePhase[];
  howToRead: string[];
  bucket: { name: string; text: string };
}

export interface BuildingItem {
  title: string;
  text: string;
}

export interface Building {
  keep: BuildingItem[];
  improve: BuildingItem[];
  avoid: BuildingItem[];
  throwingEmphasis: string[];
  drillEmphasis: string[];
}

export interface ProgressMetric {
  label: string;
  baseline: number;
  target: number;
  unit?: string;
  lowerIsBetter?: boolean;
}

export interface ProgressRow {
  objective: string;
  baseline: string;
  target: string;
  measure: string;
  metrics?: ProgressMetric[];
}

export interface CoachNotes {
  bestWeapon: string;
  biggestOpportunity: string;
  shapeTarget: string;
}

export interface PlayerReport {
  summary?: { outings: number; ip: string; pitches: number; arsenal: string[] };
  snapshot?: SnapshotStat[];
  strikeByOuting?: { standard: number; points: StrikeByOuting[] };
  statProfile?: { groups: StatGroup[]; footnote?: string };
  outings?: { tables: OutingTable[]; footnote?: string };
  arsenal?: ArsenalPitch[];
  coachNotes?: CoachNotes;
  pitchProfiles?: PitchProfile[];
  moundForce?: MoundForce;
  building?: Building;
  progress?: ProgressRow[];
  goals?: string[];
}

export interface RoutineOverrides {
  armCare?: Record<string, Routine>;
  drills?: Record<string, Routine>;
  medBall?: Record<string, Routine>;
}

export interface Player {
  id: string; // "tate-jones" (URL slug)
  name: string;
  number: number;
  position: string;
  bats?: string;
  throws: 'R' | 'L';
  height: string;
  weight: string;
  season: string;
  program: { start: string; end: string; title: string };
  schedule: ScheduleDay[];
  bullpens: BullpenPlan[];
  report?: PlayerReport;
  overrides?: RoutineOverrides;
}
