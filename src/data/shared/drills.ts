import type { DrillTool, Exercise, Routine } from '../../types/player';

const d = (name: string, tool: DrillTool, rx: string): Exercise => ({ name, tool, rx });

export const drills: Record<string, Routine> = {
  '1': {
    id: '1', title: 'Drill Set · Day 1', subtitle: '7 drills',
    exercises: [
      d('Hinge', 'CVB', '2 × 5'), d('Slide/Drop', 'CVB', '2 × 5'), d('Leg Wrap', 'CVB', '2 × 5'),
      d('Tip Toe Drop', 'VPX', '2 × 6'), d('Slider to VS', 'VPX', '2 × 6'),
      d('Rock/Fire Shot', 'MB', '1 × 8'), d('Step Back', 'MB', '1 × 6'),
    ],
  },
  '2': {
    id: '2', title: 'Drill Set · Day 2', subtitle: '6 drills',
    exercises: [
      d('Box Drills w/ Hold', 'EXT', '1 × 10'), d('Box Drills w/ Throw', 'EXT', '3 × 3'),
      d('Chair Load', 'VPX', '2 × 6'), d('Elevated Drop', 'VPX', '2 × 6'),
      d('Reverse Pivot', 'MB', '1 × 6'), d('Closed Side Lunge', 'MB', '1 × 5'),
    ],
  },
  '3': {
    id: '3', title: 'Drill Set · Day 3', subtitle: '6 drills',
    exercises: [
      d('Hinge', 'CVB', '2 × 5'), d('Stride Hinge', 'CVB', '2 × 5'), d('Tap/Go', 'CVB', '2 × 5'),
      d('Roundball Drop', 'WB', '2 × 6'), d('Slide/Lift', 'WB', '2 × 6'), d('High Lift/Go', 'WB', '2 × 6'),
    ],
  },
};

export interface ToolGuide {
  code: DrillTool;
  name: string;
  drills: string[];
  notes: string[];
}

export const TOOL_GUIDE: Record<DrillTool, ToolGuide> = {
  CVB: {
    code: 'CVB', name: 'Core Velo Belt',
    drills: ['Hinge', 'Slide/Drop', 'Leg Wrap', 'Stride Hinge', 'Tap/Go'],
    notes: [
      'Feed the flaw and redirect your momentum in the right direction',
      'Feel the pull of the bands to move your hips and lower half into the right positions',
      'Dominate the kinetic chain from the ground up',
    ],
  },
  MB: {
    code: 'MB', name: 'Medicine Ball',
    drills: ['Rock/Fire Shot', 'Step Back', 'Reverse Pivot', 'Closed Side Lunge'],
    notes: [
      'Maximize rotational strength and velocity',
      'Isolate delivery points to build momentum and strength in phases',
    ],
  },
  WB: {
    code: 'WB', name: 'Water Bag',
    drills: ['Roundball Drop', 'Slide/Lift', 'High Lift/Go'],
    notes: [
      'Use constantly shifting momentum to increase trunk strength',
      'Allow momentum to pull you into exaggerated delivery positions to build muscle memory',
    ],
  },
  EXT: {
    code: 'EXT', name: 'Extension',
    drills: ['Box Drills w/ Hold', 'Box Drills w/ Throw'],
    notes: [
      'Increase hip mobility, internal and external rotation through stretches',
      'Increase strength and stability of the groin',
      'Use that mobility, stability and strength to widen your stride and range of motion with maximum speed and explosion',
    ],
  },
  NF: {
    code: 'NF', name: 'NewtForce',
    drills: ['Kikuchi', 'Darvish', 'Step Back'],
    notes: [
      'Unweighting: get your hips and body weight off the rubber fast, most efficiently done by moving the balance leg off the ground as fast as possible',
      'Drop: move mass down the mound without controlling and catching it; it has to happen with a drift, moving toward the ground and the plate at the same time',
    ],
  },
  VPX: {
    code: 'VPX', name: 'VPX',
    drills: ['Tip Toe Drop', 'Slider to VS', 'Chair Load', 'Elevated Drop'],
    notes: [
      'Stabilize the back leg in extension and flexion throughout your delivery to prevent collapse',
      'Allow the pull-down to set your hips during your drift for max efficiency down the mound',
      'For drop, let the tension pull you uncontrollably down after unweighting',
    ],
  },
};

export const TOOL_ORDER: DrillTool[] = ['CVB', 'MB', 'WB', 'NF', 'EXT', 'VPX'];
