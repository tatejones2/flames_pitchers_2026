import type { ArmCareId, Exercise, Routine } from '../../types/player';

const ex = (name: string, rx?: string): Exercise => ({ name, rx });

export const ARM_CARE_INTRO =
  'The arm is the last link in a chain. Arm care keeps the shoulder and elbow healthy; strength and mobility keep them from doing everyone else’s job.';

export const ARM_CARE_PHASES: { id: string; title: string; subtitle: string; routines: ArmCareId[] }[] = [
  { id: 'p1', title: 'Phase 1', subtitle: 'Maintenance and Build Up', routines: ['p1-d1', 'p1-d2', 'p1-d3', 'p1-d4'] },
  { id: 'p2', title: 'Phase 2', subtitle: 'Mound and Bullpen', routines: ['p2-rec1', 'p2-str1', 'p2-rec2'] },
];

export const armCare: Record<ArmCareId, Routine> = {
  'p1-d1': {
    id: 'p1-d1', group: 'Phase 1', title: 'Phase 1 · Day 1', subtitle: 'Maintenance and Build Up',
    exercises: [
      ex('Kickstand TTN', 'x10'), ex('Kneeling T-Spine', 'x10'), ex('Lumbar Rotation', 'x10'),
      ex('QP Serratus Slide', '2x'), ex('Pike Toe Touch', '2 × 10'), ex('Waiter Carries', '3 laps'),
      ex('Blackburns', '4 × 5 s'), ex('Band YTA', '2 × 10'), ex('90/90 Iso IR/ER', '3 × 30 s'),
    ],
  },
  'p1-d2': {
    id: 'p1-d2', group: 'Phase 1', title: 'Phase 1 · Day 2', subtitle: 'Maintenance and Build Up',
    exercises: [
      ex('Toe Touch Series', 'x8'), ex('ABD IR/ER', 'x10'), ex('Table Top Figure 4', '4 × 10 s'),
      ex('Band Bear Crawls', '2x'), ex('HP Rotations', '2 × 10'), ex('Overhead Carries', '2 × 2 laps'),
      ex('Prone Swimmers', '2 × 12'), ex('Terrible 5s', '2x'), ex('Plate Pinches', '4 × 30 s'),
    ],
  },
  'p1-d3': {
    id: 'p1-d3', group: 'Phase 1', title: 'Phase 1 · Day 3', subtitle: 'Maintenance and Build Up',
    exercises: [
      ex('QP TTN', 'x10'), ex('RFE T-Spine', 'x8'), ex('Prayer Stretch', 'x8'),
      ex('KB Windmill', 'x10'), ex('HP Band Clocks', '2 × 6'), ex('Waiter Press', '2 × 10'),
      ex('Prone W Lift/Press', '2 × 12'), ex('Isometric IR/ER', '3 × 30 s'), ex('Serratus Wall Slide', '2 × 12'),
    ],
  },
  'p1-d4': {
    id: 'p1-d4', group: 'Phase 1', title: 'Phase 1 · Day 4', subtitle: 'Maintenance and Build Up',
    exercises: [
      ex('Kneeling Hip IR/ER', 'x8'), ex('FR Thoracic Ext', 'x8'), ex('Bicep Floss', 'x10'),
      ex('Band Bear Circles', '2x'), ex('HP KB Switch', '2 × 8'), ex('SB YTW Holds', '5 × 10 s'),
      ex('90/90 Ecc IR/ER', '3 × 30 s'), ex('Super Marios', '2 × 12'), ex('Rice Bucket', '6 × 30 s'),
    ],
  },
  'p2-rec1': {
    id: 'p2-rec1', group: 'Phase 2', title: 'Phase 2 · Recovery 1', subtitle: 'Mound and Bullpen',
    exercises: [
      ex('Kickstand TTN', 'x10'), ex('Kneeling T-Spine', 'x10'), ex('Lumbar Rotation', 'x10'),
      ex('Bicep Floss', 'x10'), ex('Toe Touch Series', 'x8'), ex('ABD IR/ER', 'x10'),
      ex('Table Top Figure 4', '4 × 10 s'), ex('QP Serratus Slides', '2 × 60 ft'), ex('Band Bear Circles', '2 c/cc'),
      ex('Pike Toe Touch', '2 × 8'), ex('HP KB Slide', '2 × 8'), ex('Overhead Carries', '2 × 2 laps'),
      ex('Blackburns', '4 × 5 s'), ex('Isometric ER/IR', '4 × 30 s'), ex('Rice Buckets', '4 × 20 s'),
    ],
  },
  'p2-str1': {
    id: 'p2-str1', group: 'Phase 2', title: 'Phase 2 · Strength 1', subtitle: 'Mound and Bullpen',
    exercises: [
      ex('Band 90/90 Eccentric IR/ER', '2 × 10-12'), ex('Terrible 5s', '2 × 10-12'), ex('Serratus Wall Slides', '2 × 10-12'),
      ex('Band Cubans', '2 × 10-12'), ex('Banded YTM', '2 × 10-12'), ex('Prone W Lift and Press', '2 × 10-12'),
      ex('Band ER to Flexion', '2 × 10-12'), ex('Waiters Press', '2 × 10-12'), ex('SL Arm Bar', '2 × 10-12'),
      ex('SL Flexion/ABD', '2 × 10-12'),
    ],
  },
  'p2-rec2': {
    id: 'p2-rec2', group: 'Phase 2', title: 'Phase 2 · Recovery 2', subtitle: 'Mound and Bullpen',
    exercises: [
      ex('QP TTN', 'x10'), ex('KB Windmill', 'x10'), ex('RFE T-Spine', 'x8'),
      ex('Prayer Stretch', 'x8'), ex('FR Thoracic Ext', 'x8'), ex('Kneeling Hip IR/ER', 'x8'),
      ex('Band Bear Crawls', '2 × 30 ft'), ex('HP Band Clocks', '2 × 6'), ex('HP Rotation', 'x10'),
      ex('HK Waiter’s Holds', '3 × 30 s'), ex('Prone Swimmers', '2 × 10'), ex('90/90 Iso IR/ER', '3 × 30 s'),
      ex('SB YTW Holds', '10 × 5 s'), ex('Side Plank Catches', '3 × 30'), ex('Plate Pinches', '4 × 30 s'),
    ],
  },
};

export const ARM_CARE_REFERENCE = {
  manuals: [
    'ER', 'Prone ABD', 'Swimmers', 'Tempo full can', 'Prone band serratus', 'Iso ER @ 160/90',
    'D2 pattern', 'Body blade', 'Decel catches', 'Waiter’s carry',
  ],
  stability: ['Bear crawl', 'Pike toe touch', 'Overhead carries', 'HP rotations', 'HP KB drags'],
  menu: [
    {
      title: 'Isometrics',
      items: [
        'SB YTM holds', '90/90 IR/ER', 'Waiter’s holds', 'Arm bar', 'Y step back (flexion)', 'Y HK hold (extension)',
        'Blackburns', 'Side plank catches', '90/90 walk outs', 'Plate pinches (2 and 3 finger)',
      ],
    },
    {
      title: 'Dynamic',
      items: [
        'Plyo ER catches', 'Supine plyo IR catches', 'Scaption band perturbations', 'Body blade', 'Trampoline 90/90',
        'Plank serratus slides', 'Closed chain series', '90/90 ER turn', 'Eccentric 90/90 IR/ER', 'Terrible 5s and 6s',
        'Serratus wall slides', 'Band swimmers', 'Prone swimmers', 'Prone YTM lift offs', 'Prone lift off to press',
        'Super Marios', 'Band YTM',
      ],
    },
    {
      title: 'Mobility',
      items: [
        'KB windmill', 'Lumbar rotation', 'Kneeling t-spine', 'Lat stretch', 'Bicep floss', 'ABD IR/ER', 'Pigeon stretch',
        'Toe touch series', 'Hip flexor stretch', 'Kickstand TTN', 'Cat/cow', 'Thoracic extension', 'Pec stretch',
      ],
    },
  ],
  menuNote: 'Mobility, stability + isometrics: 2 x 10-12 for all',
};
