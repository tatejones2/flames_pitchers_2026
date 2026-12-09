import type { DrillTool, Exercise, Player } from '../../types/player';
import { profile } from '../shared/pitchProfile';
import { STANDARD_SCHEDULE } from '../shared/standardSchedule';

/* ------------------------------------------------------------------ */
/* Seth's individual drill plan (overrides the shared drill sets).    */
/* ------------------------------------------------------------------ */

const d = (name: string, tool: DrillTool, rx: string): Exercise => ({ name, tool, rx });

const drillSets = {
  '1': {
    id: '1', title: 'Drill Set · Day 1', subtitle: '7 drills',
    exercises: [
      d('Box Drills w/ Hold', 'EXT', '1 × 10'), d('Box Drills w/ Throw', 'EXT', '3 × 3'),
      d('Hinge', 'CVB', '2 × 5'), d('Slide/Drop', 'CVB', '2 × 5'), d('Tap/Go', 'CVB', '2 × 5'),
      d('Slide/Lift', 'WB', '2 × 6'), d('High Lift/Go', 'WB', '2 × 6'),
    ],
  },
  '2': {
    id: '2', title: 'Drill Set · Day 2', subtitle: '6 drills',
    exercises: [
      d('Kikuchi', 'NF', '2 × 5'), d('Darvish', 'NF', '2 × 5'), d('Roll-in', 'NF', '2 × 5'),
      d('Copenhagen Plank', 'EXT', '2 × 15 s'), d('Frog Stretch', 'EXT', '2 × 30 s'),
      d('MB Hold Rotation', 'EXT', '1 × 3'),
    ],
  },
  '3': {
    id: '3', title: 'Drill Set · Day 3', subtitle: '7 drills',
    exercises: [
      d('Slide/Drop', 'CVB', '2 × 5'), d('Leg Wrap', 'CVB', '2 × 5'),
      d('Chair Load', 'VPX', '2 × 5'), d('Slide to VS', 'VPX', '2 × 5'),
      d('Spine Snake', 'MB', '2 × 6'), d('Reverse Pivot', 'MB', '2 × 6'), d('Hook’ems', 'MB', '2 × 6'),
    ],
  },
};

const sethWay: Player = {
  id: 'seth-way',
  name: 'Seth Way',
  number: 39,
  position: 'RHP',
  throws: 'R',
  height: '6-2',
  weight: '200',
  season: 'Fall 2026',
  program: { start: '2026-11-23', end: '2027-01-17', title: 'Offseason Throwing Program' },
  schedule: STANDARD_SCHEDULE,
  overrides: { drills: drillSets },

  bullpens: [
    {
      id: 1, date: '2026-12-23', count: 20, intensity: '75%',
      mix: [{ pitch: 'FB', count: 11 }, { pitch: 'CT', count: 3 }, { pitch: 'SL', count: 3 }, { pitch: 'CH', count: 3 }],
      windup: 10, stretch: 10,
      command: ['Everything box', 'Get the feel for moving down the mound', 'Execute in the zone'],
      intensityNotes: ['Get a feel for your delivery at a decent speed', 'Velo and intent should be easy to maintain throughout the pen'],
    },
    {
      id: 2, date: '2026-12-29', count: 20, intensity: '80-85%',
      mix: [{ pitch: 'FB', count: 8 }, { pitch: 'CT', count: 4 }, { pitch: 'SL', count: 4 }, { pitch: 'CH', count: 4 }],
      windup: 10, stretch: 10,
      command: ['Fastballs to each side of the plate', 'Box all off-speed', 'Still executing in the zone with all pitches'],
      intensityNotes: ['Velo and intent should tick up', 'Still maintainable throughout the pen', 'Fastball arm-speed for all pitches'],
    },
    {
      id: 3, date: '2027-01-02', count: 25, intensity: '90%',
      mix: [{ pitch: 'FB', count: 8 }, { pitch: 'CT', count: 6 }, { pitch: 'SL', count: 5 }, { pitch: 'CH', count: 6 }],
      windup: 12, stretch: 13,
      command: ['Fastballs to both sides and above the zone', 'Execute off-speed in the zone', 'Put-aways with best 2K pitches'],
      intensityNotes: ['Move your body fast in the delivery', 'One step away from full-go', 'Velo and intent similar to a pregame bullpen'],
    },
    {
      id: 4, date: '2027-01-05', count: 15, intensity: '75%',
      mix: [{ pitch: 'FB', count: 4 }, { pitch: 'CT', count: 4 }, { pitch: 'SL', count: 4 }, { pitch: 'CH', count: 3 }],
      windup: 8, stretch: 7,
      command: ['Execute fastballs in with intent', 'Tunnel off-speed to each side like you would against LHH/RHH'],
      intensityNotes: ['High intent touch and feel pen', 'Midweek intent', 'Preparation, but not full-go'],
    },
    {
      id: 5, date: '2027-01-09', count: 30, countLabel: '30', sets: 2, intensity: '90%+',
      mix: [{ pitch: 'FB', count: 'Choice' }, { pitch: 'CT', count: 'Choice' }, { pitch: 'SL', count: 'Choice' }, { pitch: 'CH', count: 'Choice' }],
      windup: 15, stretch: 15,
      command: ['3-pitch AB plan', 'Execute the way you get hitters out', 'Full mix: in, away, up, put-away and off the plate'],
      intensityNotes: ['Full-go, game-like intent', 'One week away from pitching live', 'Get after it'],
    },
  ],

  report: {
    summary: { outings: 6, ip: '13.1', pitches: 267, arsenal: ['FB', 'CT', 'SL', 'CH'] },

    snapshot: [
      { stat: 'Strike %', value: '58.8%', delta: '−4.2 pts vs standard', good: false, staff: '63%', ncaa: '60.6%' },
      { stat: 'WHIP', value: '1.80', delta: '+0.19 vs NCAA', good: false, staff: '–', ncaa: '1.61' },
      { stat: 'K/9', value: '10.12', delta: '+1.1 vs standard', good: true, staff: '9.0', ncaa: '8.28' },
      { stat: 'BB/9', value: '7.42', delta: '+4.4 vs standard', good: false, staff: '3.0', ncaa: '4.73' },
      { stat: 'P/IP', value: '20.0', delta: '+5.0 vs standard', good: false, staff: '15.0', ncaa: '17.7' },
    ],

    strikeByOuting: {
      standard: 63,
      points: [
        { date: 'Sep 18', pct: 63 }, { date: 'Sep 25', pct: 63 }, { date: 'Oct 2', pct: 51 },
        { date: 'Oct 9', pct: 57 }, { date: 'Oct 13', pct: 59 }, { date: 'Oct 22', pct: 60 },
      ],
    },

    statProfile: {
      footnote:
        'Rankings compare against the 18 pitchers on staff. Rate stats rank only pitchers with 3.0+ IP (16 pitchers); volume stats rank by total.',
      groups: [
        {
          title: 'Workload + Volume',
          stats: [
            { label: 'Pitches', value: '267', rank: 10, of: 18 },
            { label: 'Strikes', value: '157', rank: 10, of: 18 },
            { label: 'Strike %', value: '58.8%', rank: 9, of: 16 },
            { label: 'Innings', value: '13.1', rank: 10, of: 18 },
            { label: 'Outs', value: '40', rank: 10, of: 18 },
            { label: 'Batters Faced', value: '68', rank: 10, of: 18 },
          ],
        },
        {
          title: 'Run Prevention + Contact',
          stats: [
            { label: 'ERA', value: '6.75', rank: 12, of: 16 },
            { label: 'ER', value: '10', rank: 12, of: 18 },
            { label: 'H', value: '13', rank: 9, of: 18 },
            { label: 'HBP', value: '4', rank: 16, of: 18 },
            { label: 'WHIP', value: '1.80', rank: 10, of: 16 },
            { label: 'BAA', value: '.245', rank: 9, of: 16 },
          ],
        },
        {
          title: 'Dominance + Command',
          stats: [
            { label: 'K', value: '15', rank: 6, of: 18 },
            { label: 'BB', value: '11', rank: 14, of: 18 },
            { label: 'K/BB', value: '1.36', rank: 9, of: 16 },
            { label: 'K/9', value: '10.12', rank: 4, of: 16 },
            { label: 'BB/9', value: '7.42', rank: 11, of: 16 },
            { label: 'Whiff %', value: '21.3%', rank: 11, of: 16 },
          ],
        },
        {
          title: 'Count Control + At-Bat Outcomes',
          stats: [
            { label: '1PK %', value: '55.9%', rank: 8, of: 16 },
            { label: 'Out %', value: '58.8%', rank: 13, of: 16 },
            { label: '3BC', value: '19', rank: 13, of: 18 },
            { label: '1PK', value: '38', rank: 9, of: 18 },
            { label: 'AB', value: '53', rank: 10, of: 18 },
            { label: 'SM', value: '23', rank: 9, of: 18 },
            { label: 'SW', value: '108', rank: 10, of: 18 },
            { label: 'BF/IP', value: '5.10', rank: 13, of: 16 },
            { label: 'P/IP', value: '20.0', rank: 13, of: 16 },
            { label: 'K-BB %', value: '5.9%', rank: 7, of: 16 },
            { label: 'H+BB', value: '24', rank: 12, of: 18 },
            { label: 'Efficiency (P/BF)', value: '3.93', rank: 9, of: 16 },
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
            { date: 'Sep 18', values: ['30', '19', '63.3%', '2.0', '6', '9', '0.00', '0', '3', '1', '2', '0', '1.50', '.143'] },
            { date: 'Sep 25', values: ['54', '34', '63.0%', '3.0', '9', '18', '18.00', '6', '3', '5', '2', '2', '2.33', '.357'] },
            { date: 'Oct 2', values: ['51', '26', '51.0%', '2.0', '6', '10', '0.00', '0', '3', '1', '2', '1', '1.50', '.143'] },
            { date: 'Oct 9', values: ['14', '8', '57.1%', '0.2', '2', '3', '0.00', '0', '1', '0', '0', '0', '0.00', '.000'] },
            { date: 'Oct 13', values: ['46', '27', '58.7%', '3.0', '9', '12', '0.00', '0', '2', '1', '2', '1', '1.00', '.111'] },
            { date: 'Oct 22', values: ['72', '43', '59.7%', '2.2', '8', '16', '13.50', '4', '3', '5', '3', '0', '3.00', '.385'] },
          ],
          totals: { label: 'FALL', values: ['267', '157', '58.8%', '13.1', '40', '68', '6.75', '10', '15', '13', '11', '4', '1.80', '.245'] },
        },
        {
          title: 'Execution + Count Control',
          columns: ['1PK%', 'Whiff%', 'Out%', 'K/9', 'BB/9', '3BC', '1PK', 'AB', 'SM', 'SW'],
          rows: [
            { date: 'Sep 18', values: ['66.7%', '23.1%', '66.7%', '13.50', '9.00', '2', '6', '7', '3', '13'] },
            { date: 'Sep 25', values: ['61.1%', '28.0%', '50.0%', '9.00', '6.00', '2', '11', '14', '7', '25'] },
            { date: 'Oct 2', values: ['50.0%', '47.4%', '60.0%', '13.50', '9.00', '6', '5', '7', '9', '19'] },
            { date: 'Oct 9', values: ['66.7%', '0.0%', '66.7%', '13.50', '0.00', '0', '2', '3', '0', '5'] },
            { date: 'Oct 13', values: ['58.3%', '5.9%', '75.0%', '6.00', '6.00', '3', '7', '9', '1', '17'] },
            { date: 'Oct 22', values: ['43.8%', '10.3%', '50.0%', '10.12', '10.12', '6', '7', '13', '3', '29'] },
          ],
          totals: { label: 'FALL', values: ['55.9%', '21.3%', '58.8%', '10.12', '7.42', '19', '38', '53', '23', '108'] },
        },
      ],
    },

    arsenal: [
      { code: 'FB', name: 'Fastball', usage: '55%', count: 148, velo: 90.3, ivb: 18.1, hb: 11.1, strikePct: '60%', whiffPct: '16%' },
      { code: 'CT', name: 'Cutter', usage: '22%', count: 60, velo: 84.5, ivb: 6.3, hb: -4.1, strikePct: '58%', whiffPct: '16%' },
      { code: 'SL', name: 'Slider', usage: '11%', count: 30, velo: 77.2, ivb: -3.2, hb: -12.9, strikePct: '53%', whiffPct: '33%' },
      { code: 'CH', name: 'Changeup', usage: '10%', count: 26, velo: 82.9, ivb: 1.1, hb: 6.2, strikePct: '58%', whiffPct: '50%' },
    ],

    coachNotes: {
      bestWeapon: 'Fastball and changeup. Good shape, low BAA, and high whiff.',
      biggestOpportunity:
        'New cutter/slider combo and command. Get those STR% up to 63+ for FB and 60+ for offspeed.',
      shapeTarget:
        'Goal for the cutter to be around 8x-1 and the slider to be 0x-5. Velo is important to both: cutter around 85-88 and slider 80-82.',
    },

    pitchProfiles: [
      profile('FB', 'Fastball',
        ['60.1%', '87.5 mph', '55% / 148', '90.3', '89.0–92.0', '93.6', '2059', '2391', '+18.1 in', '+11.1 in', '213°', '1:00', '−4.9°', '5.7 ft', '+1.4 ft', '6.0 ft', '50.0%', '57.5%', '9.1%', '.222', '16.4%', '23.0%'],
        [['88', '60'], ['62%', '57%'], ['18%', '14%'], ['26%', '19%'], ['52%', '47%']]),
      profile('CT', 'Cutter',
        ['58.3%', '80.3 mph', '22% / 60', '84.5', '82.8–86.1', '89.3', '2400', '2633', '+6.3 in', '−4.1 in', '141°', '10:45', '−6.6°', '5.5 ft', '+1.9 ft', '5.8 ft', '53.3%', '64.7%', '13.6%', '.400', '16.0%', '10.7%'],
        [['36', '24'], ['56%', '62%'], ['20%', '10%'], ['11%', '11%'], ['47%', '62%']]),
      profile('SL', 'Slider',
        ['53.3%', '81.7 mph', '11% / 30', '77.2', '74.9–79.0', '82.7', '2645', '2796', '−3.2 in', '−12.9 in', '71°', '8:00', '−8.2°', '5.4 ft', '+2.0 ft', '5.6 ft', '33.3%', '42.9%', '0.0%', '.111', '33.3%', '30.0%'],
        [['23', '7'], ['52%', '57%'], ['33%', '33%'], ['27%', '40%'], ['35%', '29%']]),
      profile('CH', 'Changeup',
        ['57.7%', '80.9 mph', '10% / 26', '82.9', '81.3–85.0', '85.4', '1043', '2364', '+1.1 in', '+6.2 in', '270°', '3:00', '−7.5°', '5.7 ft', '+1.5 ft', '5.9 ft', '38.5%', '25.0%', '28.6%', '.286', '50.0%', '31.3%'],
        [['2', '24'], ['50%', '58%'], ['0%', '50%'], ['0%', '33%'], ['50%', '38%']]),
    ],

    moundForce: {
      source: 'Curve shape rebuilt from each pitch’s peaks, timing and impulse metrics across 22 NewtForce throws.',
      body: [
        { label: 'Height', value: '6′2″' },
        { label: 'Body weight', value: '199–200 lb' },
        { label: 'Stride', value: '64 in' },
      ],
      unweighting: {
        lb: '63 lb',
        pct: '32%',
        text: 'This is the amount or percentage of weight you get off the mound. The goal is a minimum of 50%. The lighter you are in the unweighting, the better.',
      },
      phases: [
        {
          num: '01', title: 'Load',
          headline: [{ label: 'Z Back', value: '362 lb', sub: '1.81 × body weight' }],
          detail: ['Peaks 0.32 s before the lead-leg Z peak.'],
          definitions: ['Z Back: peak downward force the back leg drives into the mound (lb and × body weight).'],
        },
        {
          num: '02', title: 'Drive',
          headline: [
            { label: 'Accel Score', value: '0.30 sec', sub: '60.0 lb·s of push' },
            { label: 'Player Velo', value: '6.6 mph', sub: 'Peak speed down the mound' },
          ],
          detail: ['Y Back peak: 207 lb of push toward home.'],
          definitions: [
            'Accel Score: back-leg push toward the plate (force × time) relative to body weight.',
            'Player Velo: peak speed of the body down the mound.',
          ],
        },
        {
          num: '03', title: 'Transfer',
          headline: [
            { label: 'Y/Z Transfer · Back', value: '0.044 sec', sub: 'Back leg' },
            { label: 'Y/Z Transfer · Front', value: '−0.042 sec', sub: 'Lead leg' },
          ],
          detail: ['Back-leg Y peak lands 0.044 s after its Z peak; the lead-leg peaks land together (−0.042 s).'],
          definitions: [
            'Y/Z Transfer: time between a leg’s Z peak (down) and its Y peak (along the mound), for the back leg and the lead leg. Small gaps mean the two peak together.',
          ],
        },
        {
          num: '04', title: 'Block + Finish',
          headline: [
            { label: 'Z Front', value: '477 lb', sub: '2.39 × body weight' },
            { label: 'Decel Score', value: '0.22 sec', sub: '43.4 lb·s of braking' },
          ],
          detail: ['Y Front peak: 243 lb of braking force.'],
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
        name: 'Hybrid',
        text: 'Good at both ground force and rotating, continue to work on both to maximize output.',
      },
    },

    building: {
      keep: [
        { title: 'Really nice clean delivery + short arm-action', text: 'Quickness, tempo, and unweighting' },
        { title: 'Separation of 4 pitches', text: 'Don’t let anything blend (cutter/SL)' },
      ],
      improve: [
        { title: 'Strike % overall', text: 'Too many free bags and P/IP' },
        { title: 'Arm strength and power', text: 'More in the tank on everything' },
        { title: '2K pitches — FB up + OS down', text: 'Find the land and expand/chase difference' },
      ],
      avoid: [
        { title: 'Huge separation of FB/SL', text: '13 mph average separation is too much' },
        { title: 'Losing composure', text: 'Mentality and stability to take the next step' },
      ],
      throwingEmphasis: [
        'Continue to promote the short quick arm action',
        'Attack long toss days with athleticism because there is more in there',
        'Spend time every day working on the off-speed command',
        'Work on pitching from the stretch and controlling your body while still being fast',
        'Know your misses and find the immediate adjustments off of them',
      ],
      drillEmphasis: [
        'Delivery is clean. Nothing needs to change',
        'Drills for maintenance and continuing to build perfect hip load and block out front',
        'Think about extension of upper and lower half',
        'Dominate the little things and being highly efficient with each movement at full speed',
      ],
    },

    progress: [
      {
        objective: 'Force',
        baseline: 'Z Back 362 lb · Z Front 477 lb · Unweighting 63 lb (32%)',
        target: 'Z Back 400 lb · Z Front 480 lb · Unweighting 65 lb',
        measure: 'NewtForce',
        metrics: [
          { label: 'Z Back', baseline: 362, target: 400, unit: 'lb' },
          { label: 'Z Front', baseline: 477, target: 480, unit: 'lb' },
        ],
      },
      {
        objective: 'Delivery',
        baseline: 'FB release ht 5.7 ft · Ext 6.0 ft · Clean and efficient',
        target: 'Stay clean and efficient; keep release height; extension up to 6.5 ft',
        measure: 'Video / NewtForce',
        metrics: [{ label: 'Extension', baseline: 6.0, target: 6.5, unit: 'ft' }],
      },
      {
        objective: 'Arsenal — Fastball',
        baseline: '90.3 mph · IVB +18.1 · HB +11.1',
        target: '91.5 mph · IVB 19 · HB 11',
        measure: 'TrackMan',
        metrics: [
          { label: 'Velo', baseline: 90.3, target: 91.5, unit: 'mph' },
          { label: 'IVB', baseline: 18.1, target: 19, unit: 'in' },
        ],
      },
      {
        objective: 'Arsenal — Slider',
        baseline: '77.2 mph · IVB −3.2 · HB −12.9',
        target: '81.5 mph · IVB 0 · HB −8.5',
        measure: 'TrackMan',
        metrics: [
          { label: 'Velo', baseline: 77.2, target: 81.5, unit: 'mph' },
          { label: 'IVB', baseline: -3.2, target: 0, unit: 'in' },
          { label: 'HB', baseline: -12.9, target: -8.5, unit: 'in' },
        ],
      },
      {
        objective: 'Execution — Strike %',
        baseline: '59%', target: '63%', measure: 'In-season games',
        metrics: [{ label: 'Strike %', baseline: 59, target: 63, unit: '%' }],
      },
      {
        objective: 'Execution — BB/9',
        baseline: '7.42', target: '3.5', measure: 'In-season games',
        metrics: [{ label: 'BB/9', baseline: 7.42, target: 3.5, lowerIsBetter: true }],
      },
      {
        objective: 'Execution — P/IP',
        baseline: '20.0', target: '15.5', measure: 'In-season games',
        metrics: [{ label: 'P/IP', baseline: 20, target: 15.5, lowerIsBetter: true }],
      },
      {
        objective: 'Explosion',
        baseline: 'Jump 20.7 in · Power 6,326 W · mRSI 0.82',
        target: 'Power 6,500 W',
        measure: 'Lift / Jump testing',
        metrics: [{ label: 'Power', baseline: 6326, target: 6500, unit: 'W' }],
      },
      {
        objective: 'Arm Health',
        baseline: 'IR 132 N · ER 199 N · ER:IR 1.51',
        target: 'Build IR · get ER:IR below 1.15',
        measure: 'Force Frame',
        metrics: [{ label: 'ER:IR', baseline: 1.51, target: 1.15, lowerIsBetter: true }],
      },
    ],

    goals: [
      'Intentional with catch play — up to 205. “Never waste a throw”',
      'Fastball command — in and away whenever you want — 63+%',
      'Find one off-speed pitch that is automatic — create a true weapon',
    ],
  },
};

export default sethWay;
