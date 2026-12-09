import type { PitchProfile } from '../../types/player';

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

export function profile(code: string, name: string, values: string[], splits: [string, string][]): PitchProfile {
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
