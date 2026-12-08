import type {
  ArmCareId,
  DrillSetId,
  DrillTool,
  Exercise,
  MedBallId,
  PitchProfile,
  Player,
  ScheduleDay,
  ThrowType,
} from '../../types/player';

/* ------------------------------------------------------------------ */
/* Schedule helpers — one row per day.                                */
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
const TBD = { note: 'tbd' };

function day([date, week, name, type, dist, int, amt, armCare, drillSet, medBall, extra]: Row): ScheduleDay {
  return { date, week, throw: { name, type, dist, int, amt, bullpenId: extra?.bullpenId }, note: extra?.note, armCare, drillSet, medBall };
}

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
  ['2026-12-17', 4, 'OFF', 'off'],
  ['2026-12-18', 4, 'Short Box', 'bullpen', 'Mound', '60-70%', '15 pitches', 'p2-str1', _, _],
  ['2026-12-19', 4, 'Build Up', 'other', '90-120 ft', '70-75%', '8-10 throws at max', 'p2-rec2', _, 2],
  ['2026-12-20', 4, 'Bullpen #1', 'bullpen', 'Mound', '75%', '20 pitches', 'p2-str1', _, _, { bullpenId: 1 }],
  // ---- Week 5 ----
  ['2026-12-21', 5, 'Recovery', 'other', '60-90 ft', '50%', GWYN, _, _, 3],
  ['2026-12-22', 5, 'Long Toss – Air', 'longToss', '225+ ft', '75-85%', '10-12 throws at max', 'p2-str1', 2, _],
  ['2026-12-23', 5, 'Recovery', 'other', '60-90 ft', '50%', '8-10 throws at max', 'p2-rec1', _, 1],
  ['2026-12-24', 5, 'OFF', 'off', _, _, _, _, _, _, { note: 'Christmas Eve' }],
  ['2026-12-25', 5, 'OFF', 'off', _, _, _, _, _, _, { note: 'Christmas' }],
  ['2026-12-26', 5, 'Bullpen #2', 'bullpen', 'Mound', '80-85%', '25 pitches', 'p2-str1', _, _, { bullpenId: 2 }],
  ['2026-12-27', 5, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec2', 3, _],
  // ---- Week 6 ----
  ['2026-12-28', 6, 'Build Up', 'other', '90-120 ft', '70-75%', '8-10 throws at max', _, 1, _],
  ['2026-12-29', 6, 'Long Toss – Attack', 'longToss', '250+ ft', '90%+ pulldowns', '10-12 at max + 8-10 pulldowns', 'p2-rec1', _, 2],
  ['2026-12-30', 6, 'Recovery', 'other', '60-90 ft', '50%', GWYN, _, 2, _],
  ['2026-12-31', 6, 'Short Box', 'bullpen', 'Mound', '60-70%', '12 pitches', 'p2-str1', _, _],
  ['2027-01-01', 6, 'OFF', 'off', _, _, _, _, _, _, { note: 'New Year’s Day' }],
  ['2027-01-02', 6, 'Bullpen #3', 'bullpen', 'Mound', '90%', '35 pitches (2 sets)', 'p2-str1', _, _, { bullpenId: 3 }],
  ['2027-01-03', 6, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec2', _, 3],
  // ---- Week 7 ----
  ['2027-01-04', 7, 'Build Up', 'other', '90-120 ft', '70-75%', '8-10 throws at max', _, 3, _],
  ['2027-01-05', 7, 'Bullpen #4', 'bullpen', 'Mound', '80%', '20 pitches', 'p2-str1', _, _, { bullpenId: 4 }],
  ['2027-01-06', 7, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec1', _, 1],
  ['2027-01-07', 7, 'Long Toss – Attack', 'longToss', '250+ ft', '90%+ pulldowns', '6-8 at max + 5 pulldowns', _, 1, _],
  ['2027-01-08', 7, 'Recovery', 'other', '60-90 ft', '50%', GWYN, 'p2-rec2', _, 2],
  ['2027-01-09', 7, 'Bullpen #5', 'bullpen', 'Mound', '90%+', '40 pitches (2 sets)', 'p2-str1', _, _, { bullpenId: 5 }],
  ['2027-01-10', 7, 'OFF', 'off'],
  // ---- Week 8 ----
  ['2027-01-11', 8, 'Long Toss – Air', 'longToss', '250+ ft', '75-85%', '10-12 throws at max', 'p2-str1', _, 3],
  ['2027-01-12', 8, 'No plan posted', 'off', _, _, _, _, _, _, TBD],
  ['2027-01-13', 8, 'No plan posted', 'off', _, _, _, _, _, _, TBD],
  ['2027-01-14', 8, 'No plan posted', 'off', _, _, _, _, _, _, TBD],
  ['2027-01-15', 8, 'Intrasquad #1', 'event'],
  ['2027-01-16', 8, 'Intrasquad #2', 'event'],
  ['2027-01-17', 8, 'Intrasquad #3', 'event'],
];

/* ------------------------------------------------------------------ */
/* Brandt's individual drill plan (overrides the shared drill sets).  */
/* ------------------------------------------------------------------ */

const d = (name: string, tool: DrillTool, rx: string): Exercise => ({ name, tool, rx });

const drillSets = {
  '1': {
    id: '1', title: 'Drill Set · Day 1', subtitle: '7 drills',
    exercises: [
      d('Hinge', 'CVB', '2 × 6'), d('Slide/Drop', 'CVB', '2 × 6'), d('Stride Hinge', 'CVB', '2 × 6'),
      d('Tap/Go', 'CVB', '2 × 6'), d('Ground to Tip Toe', 'MB', '1 × 6'), d('Slam w/ 45', 'MB', '1 × 4'),
      d('PVC w/ VPX (Lead Leg)', 'VPX', '2 × 5'),
    ],
  },
  '2': {
    id: '2', title: 'Drill Set · Day 2', subtitle: '7 drills',
    exercises: [
      d('Box Drills w/ Hold', 'EXT', '1 × 10'), d('Box Drills w/ Throws', 'EXT', '3 × 3'),
      d('Kikuchi', 'NF', '2 × 6'), d('Darvish', 'NF', '2 × 6'), d('Step Back', 'NF', '2 × 6'),
      d('High Lift/Go', 'WB', '2 × 5'), d('Skenes Shuffle', 'WB', '1 × 10'),
    ],
  },
  '3': {
    id: '3', title: 'Drill Set · Day 3', subtitle: '7 drills',
    exercises: [
      d('Hinge', 'CVB', '2 × 6'), d('Slide/Drop', 'CVB', '2 × 6'), d('Chair Lift', 'CVB', '2 × 6'),
      d('Leg Wrap', 'CVB', '2 × 6'), d('Open Side Lunge', 'MB', '1 × 6'), d('Step Back', 'MB', '1 × 6'),
      d('Slam w/ 45', 'MB', '1 × 4'),
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Pitch profiles                                                     */
/* ------------------------------------------------------------------ */

const PROFILE_LABELS = [
  'Strike %', 'Exit velo', 'Usage / count', 'Avg velo', 'Velo range (P10–P90)', 'Max velo',
  'Avg spin (rpm)', 'Max spin (rpm)', 'Induced vert break', 'Horiz break', 'Spin direction', 'Tilt',
  'Vert approach angle', 'Release height', 'Release side', 'Extension', 'In-zone %',
  'First-pitch strike %', 'In-zone whiff %', 'BAA', 'Whiff %', 'Chase %',
];
const SPLIT_KEYS = ['Pitches', 'Strike %', 'Whiff %', 'Chase %', 'In-zone %'];

function profile(code: string, name: string, values: string[], splits: [string, string][]): PitchProfile {
  return {
    code,
    name,
    metrics: PROFILE_LABELS.map((label, i) => ({ label, value: values[i] })),
    splits: {
      rhh: Object.fromEntries(SPLIT_KEYS.map((k, i) => [k, splits[i][0]])),
      lhh: Object.fromEntries(SPLIT_KEYS.map((k, i) => [k, splits[i][1]])),
    },
  };
}

const brandtCorley: Player = {
  id: 'brandt-corley',
  name: 'Brandt Corley',
  number: 36,
  position: 'LHP',
  throws: 'L',
  height: '6-2',
  weight: '208',
  season: 'Fall 2026',
  program: { start: '2026-11-23', end: '2027-01-17', title: 'Offseason Throwing Program' },
  schedule: rows.map(day),
  overrides: { drills: drillSets },

  bullpens: [
    {
      id: 1, date: '2026-12-20', count: 20, intensity: '75%',
      mix: [{ pitch: 'FB', count: 4 }, { pitch: 'SI', count: 7 }, { pitch: 'CT', count: 3 }, { pitch: 'CB', count: 3 }, { pitch: 'CH', count: 3 }],
      windup: 10, stretch: 10,
      command: ['Everything box', 'Get the feel for moving down the mound', 'Execute in the zone'],
      intensityNotes: ['Get a feel for your delivery at a decent speed', 'Velo and intent should be easy to maintain throughout the pen'],
    },
    {
      id: 2, date: '2026-12-26', count: 25, intensity: '80-85%',
      mix: [{ pitch: 'FB', count: 3 }, { pitch: 'SI', count: 7 }, { pitch: 'CT', count: 5 }, { pitch: 'CB', count: 5 }, { pitch: 'CH', count: 5 }],
      windup: 15, stretch: 10,
      command: ['Fastballs to each side of the plate', 'Box all off-speed', 'Still executing in the zone with all pitches'],
      intensityNotes: ['Velo and intent should tick up', 'Still maintainable throughout the pen', 'Fastball arm-speed for all pitches'],
    },
    {
      id: 3, date: '2027-01-02', count: 35, sets: 2, intensity: '90%',
      mix: [{ pitch: 'FB', count: 5 }, { pitch: 'SI', count: 9 }, { pitch: 'CT', count: 7 }, { pitch: 'CB', count: 7 }, { pitch: 'CH', count: 7 }],
      windup: 15, stretch: 20,
      command: ['Fastballs to both sides and above the zone', 'Execute off-speed in the zone', 'Put-aways with best 2K pitches'],
      intensityNotes: ['Move your body fast in the delivery', 'One step away from full-go', 'Velo and intent similar to a pregame bullpen'],
    },
    {
      id: 4, date: '2027-01-05', count: 20, intensity: '80%',
      mix: [{ pitch: 'FB', count: 4 }, { pitch: 'SI', count: 4 }, { pitch: 'CT', count: 4 }, { pitch: 'CB', count: 4 }, { pitch: 'CH', count: 4 }],
      windup: 10, stretch: 10,
      command: ['Execute fastballs in with intent', 'Tunnel off-speed to each side like you would against LHH/RHH'],
      intensityNotes: ['High intent touch and feel pen', 'Midweek intent', 'Preparation, but not full-go'],
    },
    {
      id: 5, date: '2027-01-09', count: 40, sets: 2, intensity: '90%+',
      mix: [{ pitch: 'FB', count: 'Choice' }, { pitch: 'SI', count: 'Choice' }, { pitch: 'CT', count: 'Choice' }, { pitch: 'CB', count: 'Choice' }, { pitch: 'CH', count: 'Choice' }],
      windup: 20, stretch: 20,
      command: ['3-pitch AB plan', 'Execute the way you get hitters out', 'Full mix: in, away, up, put-away and off the plate'],
      intensityNotes: ['Full-go, game-like intent', 'One week away from pitching live', 'Get after it'],
    },
  ],

  report: {
    summary: { outings: 8, ip: '18.0', pitches: 301, arsenal: ['FB', 'SI', 'CT', 'CB', 'CH'] },

    snapshot: [
      { stat: 'Strike %', value: '59.1%', delta: '−3.9 pts vs standard', good: false, staff: '63%', ncaa: '60.6%' },
      { stat: 'WHIP', value: '1.06', delta: '−0.55 vs NCAA', good: true, staff: '–', ncaa: '1.61' },
      { stat: 'K/9', value: '12.00', delta: '+3.0 vs standard', good: true, staff: '9.0', ncaa: '8.28' },
      { stat: 'BB/9', value: '5.00', delta: '+2.0 vs standard', good: false, staff: '3.0', ncaa: '4.73' },
      { stat: 'P/IP', value: '16.7', delta: '+1.7 vs standard', good: false, staff: '15.0', ncaa: '17.7' },
    ],

    strikeByOuting: {
      standard: 63,
      points: [
        { date: 'Sep 15', pct: 57 }, { date: 'Sep 22', pct: 46 }, { date: 'Sep 29', pct: 71 },
        { date: 'Oct 4', pct: 56 }, { date: 'Oct 9', pct: 60 }, { date: 'Oct 13', pct: 56 },
        { date: 'Oct 20', pct: 65 }, { date: 'Oct 27', pct: 68 },
      ],
    },

    statProfile: {
      footnote:
        'Rankings compare against the 18 pitchers on staff. Rate stats rank only pitchers with 3.0+ IP (16 pitchers); volume stats rank by total.',
      groups: [
        {
          title: 'Workload + Volume',
          stats: [
            { label: 'Pitches', value: '301', rank: 4, of: 18 },
            { label: 'Strikes', value: '178', rank: 7, of: 18 },
            { label: 'Strike %', value: '59.1%', rank: 8, of: 16 },
            { label: 'Innings', value: '18.0', rank: 5, of: 18 },
            { label: 'Outs', value: '54', rank: 5, of: 18 },
            { label: 'Batters Faced', value: '72', rank: 8, of: 18 },
          ],
        },
        {
          title: 'Run Prevention + Contact',
          stats: [
            { label: 'ERA', value: '3.00', rank: 3, of: 16 },
            { label: 'ER', value: '6', rank: 6, of: 18 },
            { label: 'H', value: '9', rank: 8, of: 18 },
            { label: 'HBP', value: '0', rank: 1, of: 18 },
            { label: 'WHIP', value: '1.06', rank: 4, of: 16 },
            { label: 'BAA', value: '.145', rank: 3, of: 16 },
          ],
        },
        {
          title: 'Dominance + Command',
          stats: [
            { label: 'K', value: '24', rank: 1, of: 18 },
            { label: 'BB', value: '10', rank: 13, of: 18 },
            { label: 'K/BB', value: '2.40', rank: 4, of: 16 },
            { label: 'K/9', value: '12.00', rank: 1, of: 16 },
            { label: 'BB/9', value: '5.00', rank: 8, of: 16 },
            { label: 'Whiff %', value: '33.9%', rank: 2, of: 16 },
          ],
        },
        {
          title: 'Count Control + At-Bat Outcomes',
          stats: [
            { label: '1PK %', value: '50.0%', rank: 11, of: 16 },
            { label: 'Out %', value: '75.0%', rank: 1, of: 16 },
            { label: '3BC', value: '17', rank: 10, of: 18 },
            { label: '1PK', value: '36', rank: 10, of: 18 },
            { label: 'AB', value: '62', rank: 8, of: 18 },
            { label: 'SM', value: '41', rank: 1, of: 18 },
            { label: 'SW', value: '121', rank: 8, of: 18 },
            { label: 'BF/IP', value: '4.00', rank: 1, of: 16 },
            { label: 'P/IP', value: '16.7', rank: 6, of: 16 },
            { label: 'K-BB %', value: '19.4%', rank: 1, of: 16 },
            { label: 'H+BB', value: '19', rank: 9, of: 18 },
            { label: 'Efficiency (P/BF)', value: '4.18', rank: 14, of: 16 },
          ],
        },
      ],
    },

    outings: {
      footnote: 'Totals come from the fall stats workbook.',
      tables: [
        {
          title: 'Workload + Results',
          columns: ['P', 'S', 'Str%', 'IP', 'Outs', 'BF', 'ERA', 'ER', 'K', 'H', 'BB', 'HBP', 'WHIP', 'BAA'],
          rows: [
            { date: 'Sep 15', values: ['42', '24', '57.1%', '2.0', '6', '9', '0.00', '0', '5', '1', '2', '0', '1.50', '.143'] },
            { date: 'Sep 22', values: ['54', '25', '46.3%', '2.0', '6', '10', '4.50', '1', '2', '0', '4', '0', '2.00', '.000'] },
            { date: 'Sep 29', values: ['24', '17', '70.8%', '1.0', '3', '6', '27.00', '3', '2', '3', '0', '0', '3.00', '.500'] },
            { date: 'Oct 4', values: ['34', '19', '55.9%', '2.0', '6', '7', '0.00', '0', '2', '0', '2', '0', '1.00', '.000'] },
            { date: 'Oct 9', values: ['10', '6', '60.0%', '1.0', '3', '3', '0.00', '0', '1', '0', '0', '0', '0.00', '.000'] },
            { date: 'Oct 13', values: ['43', '24', '55.8%', '3.0', '9', '12', '6.00', '2', '1', '2', '1', '0', '1.00', '.182'] },
            { date: 'Oct 20', values: ['23', '15', '65.2%', '2.0', '6', '6', '0.00', '0', '3', '1', '0', '0', '0.50', '.167'] },
            { date: 'Oct 27', values: ['71', '48', '67.6%', '5.0', '15', '19', '0.00', '0', '8', '2', '1', '0', '0.60', '.111'] },
          ],
          totals: { label: 'FALL', values: ['301', '178', '59.1%', '18.0', '54', '72', '3.00', '6', '24', '9', '10', '0', '1.06', '.145'] },
        },
        {
          title: 'Execution + Count Control',
          columns: ['1PK%', 'Whiff%', 'Out%', 'K/9', 'BB/9', '3BC', '1PK', 'AB', 'SM', 'SW'],
          rows: [
            { date: 'Sep 15', values: ['44.4%', '37.5%', '66.7%', '22.50', '9.00', '2', '4', '7', '6', '16'] },
            { date: 'Sep 22', values: ['50.0%', '35.3%', '60.0%', '9.00', '18.00', '7', '5', '6', '6', '17'] },
            { date: 'Sep 29', values: ['50.0%', '20.0%', '50.0%', '18.00', '0.00', '1', '3', '6', '2', '10'] },
            { date: 'Oct 4', values: ['28.6%', '18.2%', '85.7%', '9.00', '9.00', '3', '2', '5', '2', '11'] },
            { date: 'Oct 9', values: ['66.7%', '40.0%', '100.0%', '9.00', '0.00', '0', '2', '3', '2', '5'] },
            { date: 'Oct 13', values: ['33.3%', '17.6%', '75.0%', '3.00', '3.00', '2', '4', '11', '3', '17'] },
            { date: 'Oct 20', values: ['66.7%', '41.7%', '100.0%', '13.50', '0.00', '1', '4', '6', '5', '12'] },
            { date: 'Oct 27', values: ['63.2%', '45.5%', '78.9%', '14.40', '1.80', '1', '12', '18', '15', '33'] },
          ],
          totals: { label: 'FALL', values: ['50.0%', '33.9%', '75.0%', '12.00', '5.00', '17', '36', '62', '41', '121'] },
        },
      ],
    },

    arsenal: [
      { code: 'FB', name: 'Fastball', usage: '20%', count: 53, velo: 92.8, ivb: 14.6, hb: -6.0, strikePct: '58%', whiffPct: '14%' },
      { code: 'SI', name: 'Sinker', usage: '37%', count: 99, velo: 92.8, ivb: 11.5, hb: -13.6, strikePct: '59%', whiffPct: '12%' },
      { code: 'CT', name: 'Cutter', usage: '23%', count: 62, velo: 84.7, ivb: 3.8, hb: 6.3, strikePct: '74%', whiffPct: '71%' },
      { code: 'CB', name: 'Curveball', usage: '6%', count: 17, velo: 78.8, ivb: -6.2, hb: 8.7, strikePct: '35%', whiffPct: '50%' },
      { code: 'CH', name: 'Changeup', usage: '13%', count: 34, velo: 85.4, ivb: 3.4, hb: -10.4, strikePct: '50%', whiffPct: '53%' },
    ],

    coachNotes: {
      bestWeapon:
        'Sinker/FB velo — 95 each time out is intimidating. Cutter — outstanding strike% and whiff, plus zero hits off of it this fall.',
      biggestOpportunity:
        'Changeup — shape and action are elite. Get it in the strike zone up to 60% of the time and it will change the game to RHH.',
      shapeTarget: 'Sinker — get it to 8x-15 every time while keeping velo.',
    },

    pitchProfiles: [
      profile('FB', 'Fastball',
        ['58.5%', '96.3 mph', '20% / 53', '92.8', '91.7–94.0', '94.7', '2070', '2221', '+14.6 in', '−6.0 in', '157°', '11:15', '−5.2°', '5.9 ft', '−2.2 ft', '6.5 ft', '43.4%', '62.5%', '6.3%', '.400', '14.3%', '16.7%'],
        [['37', '16'], ['62%', '50%'], ['19%', '0%'], ['20%', '10%'], ['46%', '38%']]),
      profile('SI', 'Sinker',
        ['58.6%', '88.9 mph', '37% / 99', '92.8', '91.7–93.9', '95.1', '2085', '2282', '+11.5 in', '−13.6 in', '128°', '10:00', '−5.9°', '5.9 ft', '−2.2 ft', '6.4 ft', '50.5%', '48.5%', '3.3%', '.278', '11.9%', '24.5%'],
        [['46', '53'], ['61%', '57%'], ['17%', '6%'], ['35%', '13%'], ['43%', '57%']]),
      profile('CT', 'Cutter',
        ['74.2%', '92.5 mph', '23% / 62', '84.7', '83.2–86.7', '88.2', '2211', '2419', '+3.8 in', '+6.3 in', '244°', '2:15', '−7.4°', '5.9 ft', '−2.2 ft', '5.9 ft', '59.7%', '57.1%', '56.3%', '.000', '70.8%', '32.0%'],
        [['23', '39'], ['74%', '74%'], ['62%', '75%'], ['25%', '35%'], ['65%', '56%']]),
      profile('CB', 'Curveball',
        ['35.3%', '56.0 mph', '6% / 17', '78.8', '77.4–80.5', '81.3', '2231', '2480', '−6.2 in', '+8.7 in', '311°', '4:30', '−9.2°', '5.9 ft', '−2.1 ft', '5.8 ft', '11.8%', '0.0%', '0.0%', '.000', '50.0%', '20.0%'],
        [['2', '15'], ['0%', '40%'], ['0%', '50%'], ['0%', '23%'], ['0%', '13%']]),
      profile('CH', 'Changeup',
        ['50.0%', '69.9 mph', '13% / 34', '85.4', '84.2–86.4', '87.1', '1443', '1851', '+3.4 in', '−10.4 in', '104°', '9:30', '−8.1°', '5.7 ft', '−2.3 ft', '6.5 ft', '20.6%', '66.7%', '16.7%', '.000', '53.3%', '33.3%'],
        [['30', '4'], ['47%', '75%'], ['58%', '33%'], ['32%', '50%'], ['17%', '50%']]),
    ],

    moundForce: {
      source: 'Curve shape rebuilt from each pitch’s peaks, timing and impulse metrics across 20 NewtForce throws.',
      body: [
        { label: 'Height', value: '6′2″' },
        { label: 'Body weight', value: '205–208 lb' },
        { label: 'Stride', value: '69 in' },
      ],
      unweighting: {
        lb: '130 lb',
        pct: '63%',
        text: 'This is the amount or percentage of weight you get off the mound. The goal is a minimum of 50%. The lighter you are in the unweighting, the better.',
      },
      phases: [
        {
          num: '01', title: 'Load',
          headline: [{ label: 'Z Back', value: '312 lb', sub: '1.50 × body weight' }],
          detail: ['Peaks 0.29 s before the lead-leg Z peak.'],
          definitions: ['Z Back: peak downward force the back leg drives into the mound (lb and × body weight).'],
        },
        {
          num: '02', title: 'Drive',
          headline: [
            { label: 'Accel Score', value: '0.30 sec', sub: '62.2 lb·s of push' },
            { label: 'Player Velo', value: '6.6 mph', sub: 'Peak speed down the mound' },
          ],
          detail: ['Y Back peak: 180 lb of push toward home.'],
          definitions: [
            'Accel Score: back-leg push toward the plate (force × time) relative to body weight.',
            'Player Velo: peak speed of the body down the mound.',
          ],
        },
        {
          num: '03', title: 'Transfer',
          headline: [
            { label: 'Y/Z Transfer · Back', value: '0.052 sec', sub: 'Back leg' },
            { label: 'Y/Z Transfer · Front', value: '0.010 sec', sub: 'Lead leg' },
          ],
          detail: ['Back-leg Y peak lands 0.052 s after its Z peak; the lead-leg peaks land together (0.010 s).'],
          definitions: [
            'Y/Z Transfer: time between a leg’s Z peak (down) and its Y peak (along the mound), for the back leg and the lead leg. Small gaps mean the two peak together.',
          ],
        },
        {
          num: '04', title: 'Block + Finish',
          headline: [
            { label: 'Z Front', value: '398 lb', sub: '1.91 × body weight' },
            { label: 'Decel Score', value: '0.20 sec', sub: '40.8 lb·s of braking' },
          ],
          detail: ['Y Front peak: 257 lb of braking force.'],
          definitions: [
            'Z Front: peak downward force through the lead leg.',
            'Decel Score: braking force × time relative to body weight, how firmly the front side stops the body.',
          ],
        },
      ],
      howToRead: [
        'Z = force pushed into the mound.',
        'Y = push toward home (above 0), brake (below 0).',
        'X = side-to-side force.',
      ],
      bucket: {
        name: 'Ground Force',
        text: 'Really good at using back leg, continue to unweight better. The faster the player velo the more power each punch has.',
      },
    },

    building: {
      keep: [
        { title: 'Power of each pitch', text: 'You can blow it past guys, believe in that' },
        { title: 'Sinker/Cutter combo', text: 'Elite pitches, command them at elite level' },
      ],
      improve: [
        { title: 'Overall command', text: 'Get to 63%, just a tick away from elite stuff + strikes' },
        { title: 'Changeup usability', text: 'Make it a pitch for both sides of the plate' },
        { title: 'Unweighting in delivery', text: 'Get to 50% or less with fast drift/drop' },
      ],
      avoid: [
        { title: 'Trying to strike people out on pitch #1', text: 'They will miss in the zone, believe in that' },
        { title: 'Losing composure', text: 'Mentality and stability will make you elite with your stuff' },
      ],
      throwingEmphasis: [
        'Work on off-speed every day and find adjustments for everything that you can make yourself in game',
        'Stamina, you need to hold 93-95 for 60+ pitches every time you pitch',
        'Perfect the sinker, it’s going to be your go to pitch',
        'Add a wind-up and work on kinetic chain, don’t rush',
      ],
      drillEmphasis: [
        'Unweighting, learn how to get off the mound and drop down with force',
        'Keep direction efficient, don’t cut yourself off',
        'Dominate the hinge and load of the back hip, make it muscle memory no matter the circumstances',
      ],
    },

    progress: [
      {
        objective: 'Force',
        baseline: 'Z Back 312 lb · Z Front 398 lb · Unweighting 130 lb (63%)',
        target: 'Z Back 375 lb · Z Front 450 lb · Unweighting 95 lb',
        measure: 'NewtForce',
        metrics: [
          { label: 'Z Back', baseline: 312, target: 375, unit: 'lb' },
          { label: 'Z Front', baseline: 398, target: 450, unit: 'lb' },
          { label: 'Unweighting', baseline: 130, target: 95, unit: 'lb', lowerIsBetter: true },
        ],
      },
      {
        objective: 'Delivery',
        baseline: 'FB release ht 5.9 ft · Ext 6.5 ft · Heavy in unweighting',
        target: 'Keep release height and extension; get lighter and a little more linear',
        measure: 'Video / NewtForce',
      },
      {
        objective: 'Arsenal — Sinker',
        baseline: '92.8 mph · IVB +11.5 · HB −13.6',
        target: '93.5 mph · IVB 8 · HB −15',
        measure: 'TrackMan',
        metrics: [
          { label: 'Velo', baseline: 92.8, target: 93.5, unit: 'mph' },
          { label: 'IVB', baseline: 11.5, target: 8, unit: 'in', lowerIsBetter: true },
          { label: 'HB', baseline: -13.6, target: -15, unit: 'in', lowerIsBetter: true },
        ],
      },
      {
        objective: 'Arsenal — Cutter',
        baseline: '84.7 mph · IVB +3.8 · HB +6.3',
        target: '88 mph · IVB 7 · HB 6',
        measure: 'TrackMan',
        metrics: [
          { label: 'Velo', baseline: 84.7, target: 88, unit: 'mph' },
          { label: 'IVB', baseline: 3.8, target: 7, unit: 'in' },
          { label: 'HB', baseline: 6.3, target: 6, unit: 'in', lowerIsBetter: true },
        ],
      },
      {
        objective: 'Execution — Strike %',
        baseline: '59%', target: '63%', measure: 'In-season games',
        metrics: [{ label: 'Strike %', baseline: 59, target: 63, unit: '%' }],
      },
      {
        objective: 'Execution — BB/9',
        baseline: '5.00', target: '3.5', measure: 'In-season games',
        metrics: [{ label: 'BB/9', baseline: 5, target: 3.5, lowerIsBetter: true }],
      },
      {
        objective: 'Execution — CH Strike %',
        baseline: '50%', target: '60%', measure: 'In-season games',
        metrics: [{ label: 'CH Strike %', baseline: 50, target: 60, unit: '%' }],
      },
      {
        objective: 'Explosion',
        baseline: 'Jump 18.2 in · Power 5,777 W · mRSI 0.63',
        target: 'Power 6,000 W · mRSI 0.70',
        measure: 'Lift / Jump testing',
        metrics: [
          { label: 'Power', baseline: 5777, target: 6000, unit: 'W' },
          { label: 'mRSI', baseline: 0.63, target: 0.7 },
        ],
      },
      {
        objective: 'Arm Health',
        baseline: 'IR 252 N · ER 217 N · ER:IR 0.86',
        target: 'Maintain arm mobility and flexion',
        measure: 'Force Frame',
      },
    ],

    goals: [
      'Improve mechanics, unweighting, and add a wind-up',
      'Improve sinker and CH command and pitch-ability',
      'Attack long toss — get to 97',
    ],
  },
};

export default brandtCorley;
