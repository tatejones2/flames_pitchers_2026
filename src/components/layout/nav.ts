export const NAV_ITEMS = [
  { to: 'today', label: 'Today' },
  { to: 'calendar', label: 'Calendar' },
  { to: 'arm-care', label: 'Arm Care' },
  { to: 'drills', label: 'Drills' },
  { to: 'med-ball', label: 'Med Ball' },
  { to: 'bullpens', label: 'Bullpens' },
  { to: 'report', label: 'Report' },
  { to: 'goals', label: 'Goals' },
] as const;

export const ROUTINE_ITEMS = NAV_ITEMS.filter((n) => ['arm-care', 'drills', 'med-ball', 'bullpens'].includes(n.to));
export const MORE_ITEMS = NAV_ITEMS.filter((n) => ['report', 'goals'].includes(n.to));
