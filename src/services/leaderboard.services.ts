import { getTokenCookie } from '@/lib/cookie-token';
import { mockLeaderboard } from '@/lib/mock/leaderboard.mock';
import type { LeaderboardResponse } from '@/interfaces/leaderboard';

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api';
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_LEADERBOARD !== 'false'; // Default to true until backend is implemented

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

export async function getLeaderboard(limit = 50): Promise<LeaderboardResponse> {
  if (USE_MOCK) return mockLeaderboard(limit);

  try {
    const res = await fetch(getUrl(`leaderboard?limit=${limit}`), {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error('leaderboard fetch failed');
    return (await res.json()) as LeaderboardResponse;
  } catch {
    return mockLeaderboard(limit);
  }
}
