import { getTokenCookie } from '@/lib/cookie-token';
import type { LeaderboardResponse } from '@/interfaces/leaderboard';

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api';

function getUrl(path: string) {
  return `${API_URL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}

function authHeaders(): Record<string, string> {
  const token = getTokenCookie();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function getLeaderboard(limit = 10): Promise<LeaderboardResponse> {
  const res = await fetch(getUrl(`leaderboard?limit=${limit}`), { headers: authHeaders() });
  if (!res.ok) throw new Error(`leaderboard fetch failed: ${res.status}`);
  return (await res.json()) as LeaderboardResponse;
}
