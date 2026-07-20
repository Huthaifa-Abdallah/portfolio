import { SITE } from '../site.config';

export interface CfStats {
  handle: string;
  rating: number | null;
  maxRating: number | null;
  rank: string | null;
  solved: number | null;
}

/**
 * Fetches Codeforces stats at BUILD TIME (never in the browser).
 * Returns null when no handle is configured or the API is unreachable,
 * so an offline build never fails and the live card simply doesn't render.
 */
export async function getCodeforcesStats(): Promise<CfStats | null> {
  const handle = SITE.codeforcesHandle;
  if (!handle) return null;

  try {
    const infoRes = await fetch(
      `https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`
    );
    if (!infoRes.ok) return null;
    const info = await infoRes.json();
    if (info.status !== 'OK' || !info.result?.length) return null;
    const user = info.result[0];

    let solved: number | null = null;
    try {
      const statusRes = await fetch(
        `https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}`
      );
      if (statusRes.ok) {
        const status = await statusRes.json();
        if (status.status === 'OK') {
          solved = new Set(
            status.result
              .filter((s: { verdict?: string }) => s.verdict === 'OK')
              .map(
                (s: { problem: { contestId?: number; index: string } }) =>
                  `${s.problem.contestId}-${s.problem.index}`
              )
          ).size;
        }
      }
    } catch {
      /* solved count is optional */
    }

    return {
      handle,
      rating: user.rating ?? null,
      maxRating: user.maxRating ?? null,
      rank: user.rank ?? null,
      solved,
    };
  } catch {
    return null;
  }
}
