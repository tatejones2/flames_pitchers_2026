import type { Routine } from '../../types/player';

export const MED_BALL_INTRO =
  'Med ball work trains the body to create and transfer rotational power from the ground up. Each routine shows up as an add-on on the throwing calendar.';
export const MED_BALL_LABEL = 'Routines | Rotational Power';

export const medBall: Record<string, Routine> = {
  '1': {
    id: '1', title: 'Med Ball 1', subtitle: '2 × 5',
    exercises: [
      { name: 'Kikuchi Drill', rx: '2 × 5' },
      { name: 'Stepback', rx: '2 × 5' },
      { name: 'Lead Leg Slam', rx: '2 × 5' },
    ],
  },
  '2': {
    id: '2', title: 'Med Ball 2', subtitle: '3 × 3',
    exercises: [
      { name: 'Open Side Lunge', rx: '3 × 3' },
      { name: 'QB Drill', rx: '3 × 3' },
      { name: 'Darvish Drill', rx: '3 × 3' },
    ],
  },
  '3': {
    id: '3', title: 'Med Ball 3', subtitle: '2 × 5',
    exercises: [
      { name: 'Janitor Drill', rx: '2 × 5' },
      { name: 'Hook’ems', rx: '2 × 5' },
      { name: 'Shovel Pass', rx: '2 × 5 each side' },
    ],
  },
};
