export interface LeaderboardEntry {
  id: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  title?: string;
  university?: string;
  rank: number;
  tier: number;
  tierName: string;
  completedTasks: number;
  delta?: number;
}

export interface LeaderboardMe {
  rank: number;
  percentile: number;
  total: number;
  delta?: number;
}

export interface LeaderboardResponse {
  entries: LeaderboardEntry[];
  total: number;
  me: LeaderboardMe | null;
}
