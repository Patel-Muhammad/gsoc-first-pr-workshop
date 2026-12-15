// Small GSoC helpers. The page (public/app.js) and the tests both use these.

// size -> [hours, coding weeks]
export const SIZES = {
  small: [90, 8],
  medium: [175, 12],
  large: [350, 12],
};

export function hoursForSize(size) {
  const entry = SIZES[String(size).toLowerCase()];
  if (!entry) throw new Error(`Unknown size: ${size}`);
  return entry[0];
}

export function weeksForSize(size) {
  /** Standard coding weeks for a project size. */
  const entry = SIZES[String(size).toLowerCase()];
  if (!entry) throw new Error(`Unknown size: ${size}`);
  return entry[1];
}

// Whole days from `today` until `target` (both are Date objects).
export function daysUntil(target, today = new Date()) {
  const a = Date.UTC(target.getFullYear(), target.getMonth(), target.getDate());
  const b = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((a - b) / 86400000) + 1;
}

// GSoC pays 45% after the midterm and 55% at the end.
export function stipendSplit(total) {
  const first = Math.round(total * 0.55 * 100) / 100;
  const second = Math.round(total * 0.45 * 100) / 100;
  return { midterm: first, final: second };
}

// GSoC needs 18 or older, and less than about 2 years in open source.
export function isEligible(age, yearsInOpenSource) {
  return age >= 18 && yearsInOpenSource <= 2;
}
