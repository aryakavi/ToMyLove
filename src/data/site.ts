/**
 * Single source of truth for text + dates.
 * Edit this file only — no need to touch the pages.
 */
export const site = {
  /** Little label on the browser tab */
  title: 'Untukmu',

  /** Her name, as it appears on the envelope */
  herName: 'Sayang',

  /** Your name, used in the letter sign-off later */
  yourName: 'Arya',

  /** First day you two were "us" — YYYY-MM-DD, used by the day counter */
  startDate: '2024-01-01',

  /** The click-to-enter button on the envelope */
  gateCta: 'Buka',
};

/** Days since `site.startDate`, inclusive */
export function daysTogether(from: string): number {
  const start = new Date(`${from}T00:00:00`);
  const now = new Date();
  const ms = now.getTime() - start.getTime();
  return Math.max(1, Math.floor(ms / 86_400_000) + 1);
}