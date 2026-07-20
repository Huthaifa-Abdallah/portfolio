/**
 * Single source of truth for personal data used across the site.
 */
export const SITE = {
  name: 'Huthifa Tabanjah',
  firstName: 'Huthifa',
  role: 'Software Engineer',
  location: 'Amman, Jordan',
  email: 'huthifatabangh777@gmail.com',
  github: 'https://github.com/Huthaifa-Abdallah',
  linkedin: 'https://www.linkedin.com/in/huthifa-tabanjh-a03288321',
  cvPath: '/cv/Huthifa-Tabanjah-CV.pdf',

  /**
   * Codeforces integration (off by default).
   * Set this to your handle (e.g. 'huthifa123') to enable the live
   * rating card in the Competitive Programming section. The rating is
   * fetched once at build time from the public Codeforces API —
   * no client-side requests, no impact on page speed.
   */
  codeforcesHandle: null as string | null,
} as const;
