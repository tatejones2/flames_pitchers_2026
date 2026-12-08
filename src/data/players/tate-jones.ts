import type {
  ArmCareId,
  DrillSetId,
  MedBallId,
  Player,
  ScheduleDay,
  ThrowType,
} from '../../types/player';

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

const tateJones: Player = {
  id: 'tate-jones',
  name: 'Tate Jones',
  number: 18,
  position: 'RHP',
  throws: 'R',
  height: '5-10',
  weight: '191',
  season: 'Fall 2026',
  program: { start: '2026-11-23', end: '2027-01-17', title: 'Offseason Throwing Program' },
  schedule: rows.map(day),

  bullpens: [
    {
      id: 1, date: '2026-12-23', count: 20, intensity: '75%',
      mix: [{ pitch: 'FB', count: 2 }, { pitch: 'SI', count: 9 }, { pitch: 'SL', count: 5 }, { pitch: 'CH', count: 4 }],
      windup: 10, stretch: 10,
      command: ['Everything box', 'Get the feel for moving down the mound', 'Execute in the zone'],
      intensityNotes: ['Get a feel for your delivery at a decent speed', 'Velo and intent should be easy to maintain throughout the pen'],
    },
    {
      id: 2, date: '2026-12-29', count: 20, intensity: '80-85%',
      mix: [{ pitch: 'FB', count: 2 }, { pitch: 'SI', count: 8 }, { pitch: 'SL', count: 5 }, { pitch: 'CH', count: 5 }],
      windup: 10, stretch: 10,
      command: ['Fastballs to each side of the plate', 'Box all off-speed', 'Still executing in the zone with all pitches'],
      intensityNotes: ['Velo and intent should tick up', 'Still maintainable throughout the pen', 'Fastball arm-speed for all pitches'],
    },
    {
      id: 3, date: '2027-01-02', count: 25, intensity: '90%',
      mix: [{ pitch: 'FB', count: 2 }, { pitch: 'SI', count: 8 }, { pitch: 'SL', count: 8 }, { pitch: 'CH', count: 7 }],
      windup: 10, stretch: 15,
      command: ['Fastballs to both sides and above the zone', 'Execute off-speed in the zone', 'Put-aways with best 2K pitches'],
      intensityNotes: ['Move your body fast in the delivery', 'One step away from full-go', 'Velo and intent similar to a pregame bullpen'],
    },
    {
      id: 4, date: '2027-01-05', count: 15, intensity: '75%',
      mix: [{ pitch: 'FB', count: 2 }, { pitch: 'SI', count: 5 }, { pitch: 'SL', count: 4 }, { pitch: 'CH', count: 4 }],
      windup: 8, stretch: 7,
      command: ['Execute fastballs in with intent', 'Tunnel off-speed to each side like you would against LHH/RHH'],
      intensityNotes: ['High intent touch and feel pen', 'Midweek intent', 'Preparation, but not full-go'],
    },
    {
      id: 5, date: '2027-01-09', count: 30, countLabel: '30', sets: 2, intensity: '90%+',
      mix: [{ pitch: 'FB', count: 'Choice' }, { pitch: 'SI', count: 'Choice' }, { pitch: 'SL', count: 'Choice' }, { pitch: 'CH', count: 'Choice' }],
      windup: 15, stretch: 15,
      command: ['3-pitch AB plan', 'Execute the way you get hitters out', 'Full mix: in, away, up, put-away and off the plate'],
      intensityNotes: ['Full-go, game-like intent', 'One week away from pitching live', 'Get after it'],
    },
  ],

  report: {
    summary: { outings: 9, ip: '18.1', pitches: 287, arsenal: ['FB', 'SI', 'SL', 'CH'] },

    snapshot: [
      { stat: 'Strike %', value: '64.1%', delta: '+1.1 pts vs standard', good: true, staff: '63%', ncaa: '60.6%' },
      { stat: 'WHIP', value: '1.47', delta: '−0.14 vs NCAA', good: true, staff: '–', ncaa: '1.61' },
      { stat: 'K/9', value: '3.93', delta: '−5.1 vs standard', good: false, staff: '9.0', ncaa: '8.28' },
      { stat: 'BB/9', value: '3.93', delta: '+0.9 vs standard', good: false, staff: '3.0', ncaa: '4.73' },
      { stat: 'P/IP', value: '15.7', delta: '+0.7 vs standard', good: false, staff: '15.0', ncaa: '17.7' },
    ],

    strikeByOuting: {
      standard: 63,
      points: [
        { date: 'Sep 15', pct: 54 }, { date: 'Sep 22', pct: 77 }, { date: 'Sep 29', pct: 78 },
        { date: 'Oct 4', pct: 68 }, { date: 'Oct 9', pct: 58 }, { date: 'Oct 13', pct: 66 },
        { date: 'Oct 22', pct: 52 }, { date: 'Oct 26', pct: 68 }, { date: 'Oct 28', pct: 76 },
      ],
    },

    statProfile: {
      footnote:
        'Rankings compare against the 18 pitchers on staff. Rate stats rank only pitchers with 3.0+ IP (16 pitchers); volume stats rank by total.',
      groups: [
        {
          title: 'Workload + Volume',
          stats: [
            { label: 'Pitches', value: '287', rank: 9, of: 18 },
            { label: 'Strikes', value: '184', rank: 6, of: 18 },
            { label: 'Strike %', value: '64.1%', rank: 3, of: 16 },
            { label: 'Innings', value: '18.1', rank: 4, of: 18 },
            { label: 'Outs', value: '55', rank: 3, of: 18 },
            { label: 'Batters Faced', value: '81', rank: 4, of: 18 },
          ],
        },
        {
          title: 'Run Prevention + Contact',
          stats: [
            { label: 'ERA', value: '5.89', rank: 11, of: 16 },
            { label: 'ER', value: '12', rank: 16, of: 18 },
            { label: 'H', value: '19', rank: 16, of: 18 },
            { label: 'HBP', value: '1', rank: 4, of: 18 },
            { label: 'WHIP', value: '1.47', rank: 9, of: 16 },
            { label: 'BAA', value: '.264', rank: 11, of: 16 },
          ],
        },
        {
          title: 'Dominance + Command',
          stats: [
            { label: 'K', value: '8', rank: 12, of: 18 },
            { label: 'BB', value: '8', rank: 8, of: 18 },
            { label: 'K/BB', value: '1.00', rank: 11, of: 16 },
            { label: 'K/9', value: '3.93', rank: 16, of: 16 },
            { label: 'BB/9', value: '3.93', rank: 5, of: 16 },
            { label: 'Whiff %', value: '14.2%', rank: 16, of: 16 },
          ],
        },
        {
          title: 'Count Control + At-Bat Outcomes',
          stats: [
            { label: '1PK %', value: '65.4%', rank: 1, of: 16 },
            { label: 'Out %', value: '67.9%', rank: 7, of: 16 },
            { label: '3BC', value: '12', rank: 5, of: 18 },
            { label: '1PK', value: '53', rank: 1, of: 18 },
            { label: 'AB', value: '72', rank: 4, of: 18 },
            { label: 'SM', value: '18', rank: 12, of: 18 },
            { label: 'SW', value: '127', rank: 5, of: 18 },
            { label: 'BF/IP', value: '4.42', rank: 7, of: 16 },
            { label: 'P/IP', value: '15.7', rank: 3, of: 16 },
            { label: 'K-BB %', value: '0.0%', rank: 11, of: 16 },
            { label: 'H+BB', value: '27', rank: 14, of: 18 },
            { label: 'Efficiency (P/BF)', value: '3.54', rank: 2, of: 16 },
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
            { date: 'Sep 15', values: ['37', '20', '54.1%', '2.0', '6', '11', '9.00', '2', '1', '3', '2', '0', '2.50', '.333'] },
            { date: 'Sep 22', values: ['31', '24', '77.4%', '2.0', '6', '9', '9.00', '2', '2', '3', '0', '0', '1.50', '.333'] },
            { date: 'Sep 29', values: ['9', '7', '77.8%', '1.0', '3', '4', '9.00', '1', '0', '1', '0', '0', '1.00', '.250'] },
            { date: 'Oct 4', values: ['22', '15', '68.2%', '2.0', '6', '6', '0.00', '0', '0', '1', '0', '0', '0.50', '.167'] },
            { date: 'Oct 9', values: ['19', '11', '57.9%', '0.2', '2', '5', '0.00', '0', '1', '1', '1', '0', '3.00', '.250'] },
            { date: 'Oct 13', values: ['35', '23', '65.7%', '2.1', '7', '11', '11.57', '3', '1', '2', '2', '0', '1.71', '.222'] },
            { date: 'Oct 22', values: ['63', '33', '52.4%', '3.1', '10', '16', '10.80', '4', '1', '2', '3', '1', '1.50', '.167'] },
            { date: 'Oct 26', values: ['38', '26', '68.4%', '2.1', '7', '10', '0.00', '0', '0', '5', '0', '0', '2.14', '.500'] },
            { date: 'Oct 28', values: ['33', '25', '75.8%', '2.2', '8', '9', '0.00', '0', '2', '1', '0', '0', '0.38', '.111'] },
          ],
          totals: { label: 'FALL', values: ['287', '184', '64.1%', '18.1', '55', '81', '5.89', '12', '8', '19', '8', '1', '1.47', '.264'] },
        },
        {
          title: 'Execution + Count Control',
          columns: ['1PK%', 'Whiff%', 'Out%', 'K/9', 'BB/9', '3BC', '1PK', 'AB', 'SM', 'SW'],
          rows: [
            { date: 'Sep 15', values: ['63.6%', '18.8%', '54.5%', '4.50', '9.00', '4', '7', '9', '3', '16'] },
            { date: 'Sep 22', values: ['88.9%', '13.3%', '66.7%', '9.00', '0.00', '0', '8', '9', '2', '15'] },
            { date: 'Sep 29', values: ['75.0%', '0.0%', '75.0%', '0.00', '0.00', '0', '3', '4', '0', '5'] },
            { date: 'Oct 4', values: ['66.7%', '16.7%', '100.0%', '0.00', '0.00', '0', '4', '6', '2', '12'] },
            { date: 'Oct 9', values: ['60.0%', '25.0%', '40.0%', '13.50', '13.50', '1', '3', '4', '2', '8'] },
            { date: 'Oct 13', values: ['72.7%', '17.6%', '63.6%', '3.86', '7.71', '2', '8', '9', '3', '17'] },
            { date: 'Oct 22', values: ['50.0%', '5.3%', '62.5%', '2.70', '8.10', '5', '8', '12', '1', '19'] },
            { date: 'Oct 26', values: ['60.0%', '4.5%', '70.0%', '0.00', '0.00', '0', '6', '10', '1', '22'] },
            { date: 'Oct 28', values: ['66.7%', '30.8%', '88.9%', '6.77', '0.00', '0', '6', '9', '4', '13'] },
          ],
          totals: { label: 'FALL', values: ['65.4%', '14.2%', '67.9%', '3.93', '3.93', '12', '53', '72', '18', '127'] },
        },
      ],
    },

    arsenal: [
      { code: 'FB', name: 'Fastball', usage: '13%', count: 35, velo: 84.8, ivb: 7.8, hb: 15.1, strikePct: '57%', whiffPct: '19%' },
      { code: 'SI', name: 'Sinker', usage: '51%', count: 135, velo: 84.8, ivb: 2.1, hb: 19.3, strikePct: '67%', whiffPct: '15%' },
      { code: 'SL', name: 'Slider', usage: '15%', count: 39, velo: 80.8, ivb: 2.2, hb: -0.1, strikePct: '59%', whiffPct: '20%' },
      { code: 'CH', name: 'Changeup', usage: '21%', count: 56, velo: 80.1, ivb: -2.8, hb: 15.7, strikePct: '64%', whiffPct: '33%' },
    ],

    coachNotes: {
      bestWeapon:
        'Strike throwing identity — elite ability to dominate bottom of the zone. Sinker has elite action and generates outs and whiffs even when they know it’s coming.',
      biggestOpportunity:
        'Add velocity separation between sinker and change up. Will make both pitches play even better.',
      shapeTarget:
        'Continue to work on getting more horizontal break on your slider −3″+ to improve that pitch in the arsenal. Also, continue to work on getting more drop on the CH relative to FB.',
    },

    pitchProfiles: (() => {
      const labels = [
        'Strike %', 'Exit velo', 'Usage / count', 'Avg velo', 'Velo range (P10–P90)', 'Max velo',
        'Avg spin (rpm)', 'Max spin (rpm)', 'Induced vert break', 'Horiz break', 'Spin direction', 'Tilt',
        'Vert approach angle', 'Release height', 'Release side', 'Extension', 'In-zone %',
        'First-pitch strike %', 'In-zone whiff %', 'BAA', 'Whiff %', 'Chase %',
      ];
      const cols: Record<string, string[]> = {
        FB: ['57.1%', '93.7 mph', '13% / 35', '84.8', '84.0–85.5', '86.2', '2063', '2184', '+7.8 in', '+15.1 in', '246°', '2:15', '−5.3°', '4.5 ft', '+2.8 ft', '5.4 ft', '51.4%', '70.0%', '20.0%', '.222', '18.8%', '5.9%'],
        SI: ['66.7%', '88.3 mph', '51% / 135', '84.8', '84.0–85.9', '86.3', '2139', '2366', '+2.1 in', '+19.3 in', '268°', '2:45', '−6.2°', '4.5 ft', '+2.9 ft', '5.4 ft', '54.1%', '64.9%', '8.3%', '.219', '15.3%', '17.7%'],
        SL: ['59.0%', '85.9 mph', '15% / 39', '80.8', '79.2–82.3', '82.6', '2223', '2500', '+2.2 in', '−0.1 in', '166°', '9:00', '−6.7°', '4.5 ft', '+3.0 ft', '4.9 ft', '48.7%', '71.4%', '16.7%', '.500', '20.0%', '20.0%'],
        CH: ['64.3%', '92.1 mph', '21% / 56', '80.1', '78.9–81.1', '81.7', '1532', '1809', '−2.8 in', '+15.7 in', '284°', '3:30', '−7.2°', '4.3 ft', '+3.1 ft', '5.1 ft', '41.1%', '53.8%', '22.2%', '.333', '33.3%', '36.4%'],
      };
      const splits: Record<string, [string, string][]> = {
        // [RHH, LHH] for Pitches, Strike%, Whiff%, Chase%, In-zone%
        FB: [['24', '11'], ['46%', '82%'], ['12%', '25%'], ['7%', '0%'], ['38%', '82%']],
        SI: [['83', '52'], ['63%', '73%'], ['20%', '8%'], ['15%', '22%'], ['53%', '56%']],
        SL: [['37', '2'], ['59%', '50%'], ['20%', '0%'], ['22%', '0%'], ['51%', '0%']],
        CH: [['21', '35'], ['62%', '66%'], ['40%', '30%'], ['25%', '43%'], ['43%', '40%']],
      };
      const splitKeys = ['Pitches', 'Strike %', 'Whiff %', 'Chase %', 'In-zone %'];
      const names: Record<string, string> = { FB: 'Fastball', SI: 'Sinker', SL: 'Slider', CH: 'Changeup' };
      return Object.keys(cols).map((code) => ({
        code,
        name: names[code],
        metrics: labels.map((label, i) => ({ label, value: cols[code][i] })),
        splits: {
          rhh: Object.fromEntries(splitKeys.map((k, i) => [k, splits[code][i][0]])),
          lhh: Object.fromEntries(splitKeys.map((k, i) => [k, splits[code][i][1]])),
        },
      }));
    })(),

    moundForce: {
      source: 'Curve shape rebuilt from each pitch’s peaks, timing and impulse metrics across 47 NewtForce throws.',
      body: [
        { label: 'Height', value: '5′10″' },
        { label: 'Body weight', value: '191–193 lb' },
        { label: 'Stride', value: '54 in' },
      ],
      unweighting: {
        lb: '136 lb',
        pct: '70%',
        text: 'This is the amount or percentage of weight you get off the mound. The goal is a minimum of 50%. The lighter you are in the unweighting, the better.',
      },
      phases: [
        {
          num: '01', title: 'Load',
          headline: [{ label: 'Z Back', value: '210 lb', sub: '1.10 × body weight' }],
          detail: ['Peaks 0.36 s before the lead-leg Z peak.'],
          definitions: ['Z Back: peak downward force the back leg drives into the mound.'],
        },
        {
          num: '02', title: 'Drive',
          headline: [
            { label: 'Accel Score', value: '0.20 sec', sub: '39.0 lb·s of push' },
            { label: 'Player Velo', value: '4.5 mph', sub: 'Peak speed down the mound' },
          ],
          detail: ['Y Back peak: 109 lb of push toward home.'],
          definitions: [
            'Accel Score: back-leg push toward the plate (force × time) relative to body weight.',
            'Player Velo: peak speed of the body down the mound.',
          ],
        },
        {
          num: '03', title: 'Transfer',
          headline: [
            { label: 'Y/Z Transfer Back', value: '0.241 sec' },
            { label: 'Front', value: '−0.030 sec' },
          ],
          detail: ['Back-leg Y peak lands 0.241 s after its Z peak; the lead-leg peaks land together.'],
          definitions: ['Small gaps mean the two peak together.'],
        },
        {
          num: '04', title: 'Block + Finish',
          headline: [
            { label: 'Z Front', value: '389 lb', sub: '2.03 × body weight' },
            { label: 'Decel Score', value: '0.14 sec', sub: '26.5 lb·s of braking' },
          ],
          detail: ['Y Front peak: 158 lb of braking force.'],
          definitions: ['Decel Score: braking force × time relative to body weight, how firmly the front side stops the body.'],
        },
      ],
      howToRead: [
        'Z = force pushed into the mound.',
        'Y = push toward home (above 0), brake (below 0).',
        'X = side-to-side force.',
      ],
      bucket: {
        name: 'Spinner',
        text: 'You make a ton of force from rotation. We need to make some adjustments to lean into it and get more out of your back leg.',
      },
    },

    building: {
      keep: [
        { title: 'Command at the bottom of the zone', text: 'Get it to the bottom line every time' },
        { title: 'Sinker/SL action and tunnel', text: 'Make those mirror each other to make X’s' },
      ],
      improve: [
        { title: 'Force from back leg', text: 'Power is going to come from actually driving' },
        { title: 'Changeup separation', text: 'Pull off velo and create top spin effect' },
      ],
      avoid: [
        { title: 'Change-up and Sinker blend', text: 'They can’t be the same pitch within 4 mph' },
        { title: 'Getting generic', text: 'Command and movement make you special' },
      ],
      throwingEmphasis: [
        'Apply more force from your back-leg in catch-play and long toss',
        'Attack long toss from your arm-slot',
        'Experiment with your change-up every day to find something unique',
        'Work to master true command of 3 pitches',
      ],
      drillEmphasis: [
        'Attack work to gain feel of using back leg to drive and push-off rubber',
        'Dominate little points of delivery to maximize rotation and speed of arm and delivery',
      ],
    },

    progress: [
      {
        objective: 'Force',
        baseline: 'Z Back 210 lb · Z Front 389 lb · Unweighting 136 lb (70%)',
        target: 'Z Back 240 lb · Z Front 400 lb · Unweighting 100 lb',
        measure: 'NewtForce',
        metrics: [
          { label: 'Z Back', baseline: 210, target: 240, unit: 'lb' },
          { label: 'Z Front', baseline: 389, target: 400, unit: 'lb' },
          { label: 'Unweighting', baseline: 136, target: 100, unit: 'lb', lowerIsBetter: true },
        ],
      },
      {
        objective: 'Delivery',
        baseline: 'FB release ht 4.5 ft · Ext 5.4 ft · Lacks backleg drive',
        target: 'Ext up to 5.8 ft, drive/drift with intent every time',
        measure: 'Video / NewtForce',
        metrics: [{ label: 'Extension', baseline: 5.4, target: 5.8, unit: 'ft' }],
      },
      {
        objective: 'Arsenal — Sinker',
        baseline: '84.8 mph · IVB +2.1 · HB +19.3',
        target: '86 mph · IVB 0 · HB 20',
        measure: 'TrackMan',
        metrics: [
          { label: 'Velo', baseline: 84.8, target: 86, unit: 'mph' },
          { label: 'IVB', baseline: 2.1, target: 0, unit: 'in', lowerIsBetter: true },
          { label: 'HB', baseline: 19.3, target: 20, unit: 'in' },
        ],
      },
      {
        objective: 'Arsenal — Changeup',
        baseline: '80.1 mph · IVB −2.8 · HB +15.7',
        target: '77 mph · IVB −5 · HB 16',
        measure: 'TrackMan',
        metrics: [
          { label: 'Velo', baseline: 80.1, target: 77, unit: 'mph', lowerIsBetter: true },
          { label: 'IVB', baseline: -2.8, target: -5, unit: 'in', lowerIsBetter: true },
          { label: 'HB', baseline: 15.7, target: 16, unit: 'in' },
        ],
      },
      {
        objective: 'Execution — SL Strike %',
        baseline: '59%', target: '63%', measure: 'In-season games',
        metrics: [{ label: 'SL Strike %', baseline: 59, target: 63, unit: '%' }],
      },
      {
        objective: 'Execution — BB/9',
        baseline: '3.93', target: '2.5', measure: 'In-season games',
        metrics: [{ label: 'BB/9', baseline: 3.93, target: 2.5, lowerIsBetter: true }],
      },
      {
        objective: 'Execution — K/BB',
        baseline: '1.00', target: '4', measure: 'In-season games',
        metrics: [{ label: 'K/BB', baseline: 1, target: 4 }],
      },
      {
        objective: 'Explosion',
        baseline: 'Jump 16.9 in · Power 5,633 W · mRSI 0.71',
        target: 'Jump 17.8 in',
        measure: 'Lift / Jump testing',
        metrics: [{ label: 'Jump', baseline: 16.9, target: 17.8, unit: 'in' }],
      },
      {
        objective: 'Arm Health',
        baseline: 'IR 165 N · ER 183 N · ER:IR 1.11',
        target: 'Maintain arm mobility and flexion',
        measure: 'Force Frame',
      },
    ],

    goals: [
      'Find CH with action at 76-77',
      'Gain force with lower half through drills',
      'Command 3 pitches intentionally 80+% of the time',
    ],
  },
};

export default tateJones;
