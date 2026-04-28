import type {
  LeaderboardEntry,
  LeaderboardResponse,
} from '@/interfaces/leaderboard';

const TIERS: { tier: number; name: string }[] = [
  { tier: 0, name: 'Newcomer' },
  { tier: 1, name: 'Explorer' },
  { tier: 2, name: 'Builder' },
  { tier: 3, name: 'Architect' },
  { tier: 4, name: 'Engineer' },
  { tier: 5, name: 'Pioneer' },
  { tier: 6, name: 'Legend' },
];

const tierByTasks = (tasks: number) => {
  if (tasks >= 45) return TIERS[6];
  if (tasks >= 35) return TIERS[5];
  if (tasks >= 25) return TIERS[4];
  if (tasks >= 18) return TIERS[3];
  if (tasks >= 10) return TIERS[2];
  if (tasks >= 5) return TIERS[1];
  return TIERS[0];
};

const SEED: Array<{
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  university: string;
  completedTasks: number;
  delta?: number;
}> = [
  { id: 'u-001', firstName: 'Yusuf', lastName: 'Hany', title: 'ML Engineer', university: 'AAST Alexandria', completedTasks: 52, delta: 2 },
  { id: 'u-002', firstName: 'Salma', lastName: 'Khaled', title: 'Fullstack Engineer', university: 'AAST Alexandria', completedTasks: 49, delta: 1 },
  { id: 'u-003', firstName: 'Omar', lastName: 'Eldin', title: 'Backend Engineer', university: 'AAST Cairo', completedTasks: 46, delta: -1 },
  { id: 'u-004', firstName: 'Mariam', lastName: 'Adel', title: 'Frontend Engineer', university: 'AAST Alexandria', completedTasks: 41, delta: 3 },
  { id: 'u-005', firstName: 'Ahmed', lastName: 'Tarek', title: 'DevOps Engineer', university: 'AAST Cairo', completedTasks: 39, delta: 0 },
  { id: 'u-006', firstName: 'Hana', lastName: 'Ibrahim', title: 'Mobile Engineer', university: 'AAST Alexandria', completedTasks: 38, delta: 2 },
  { id: 'u-007', firstName: 'Karim', lastName: 'Mostafa', title: 'Data Engineer', university: 'AAST Smart Village', completedTasks: 36, delta: -2 },
  { id: 'u-008', firstName: 'Nour', lastName: 'Amr', title: 'Frontend Engineer', university: 'AAST Alexandria', completedTasks: 35, delta: 4 },
  { id: 'u-009', firstName: 'Hassan', lastName: 'Sherif', title: 'Game Developer', university: 'AAST Cairo', completedTasks: 32, delta: 1 },
  { id: 'u-010', firstName: 'Layla', lastName: 'Fawzi', title: 'Product Designer', university: 'AAST Alexandria', completedTasks: 30, delta: 0 },
  { id: 'u-011', firstName: 'Tarek', lastName: 'Saad', title: 'Backend Engineer', university: 'AAST Cairo', completedTasks: 29, delta: -1 },
  { id: 'u-012', firstName: 'Rana', lastName: 'Abdelaziz', title: 'AI Researcher', university: 'AAST Smart Village', completedTasks: 28, delta: 2 },
  { id: 'u-013', firstName: 'Ziad', lastName: 'Mahmoud', title: 'Fullstack Engineer', university: 'AAST Alexandria', completedTasks: 27, delta: 1 },
  { id: 'u-014', firstName: 'Farida', lastName: 'Ashraf', title: 'Frontend Engineer', university: 'AAST Cairo', completedTasks: 26, delta: 0 },
  { id: 'u-015', firstName: 'Marwan', lastName: 'Hossam', title: 'Cloud Engineer', university: 'AAST Alexandria', completedTasks: 25, delta: -3 },
  { id: 'u-016', firstName: 'Lina', lastName: 'Ehab', title: 'UX Engineer', university: 'AAST Alexandria', completedTasks: 24, delta: 5 },
  { id: 'u-017', firstName: 'Adam', lastName: 'Gamal', title: 'Backend Engineer', university: 'AAST Cairo', completedTasks: 23, delta: 0 },
  { id: 'u-018', firstName: 'Jana', lastName: 'Walid', title: 'Frontend Engineer', university: 'AAST Smart Village', completedTasks: 23, delta: 2 },
  { id: 'u-019', firstName: 'Seif', lastName: 'Magdy', title: 'iOS Engineer', university: 'AAST Alexandria', completedTasks: 22, delta: -1 },
  { id: 'u-020', firstName: 'Malak', lastName: 'Sami', title: 'Data Analyst', university: 'AAST Cairo', completedTasks: 22, delta: 1 },
  { id: 'u-021', firstName: 'Youssef', lastName: 'Bahaa', title: 'Fullstack Engineer', university: 'AAST Alexandria', completedTasks: 21, delta: 3 },
  { id: 'u-022', firstName: 'Nada', lastName: 'Tamer', title: 'Frontend Engineer', university: 'AAST Cairo', completedTasks: 21, delta: 0 },
  { id: 'me', firstName: 'Mostafa', lastName: 'Nasser', title: 'Frontend Engineer', university: 'AAST Alexandria', completedTasks: 20, delta: 4 },
  { id: 'u-024', firstName: 'Habiba', lastName: 'Yasser', title: 'Backend Engineer', university: 'AAST Smart Village', completedTasks: 20, delta: -2 },
  { id: 'u-025', firstName: 'Bishoy', lastName: 'Ramy', title: 'DevOps Engineer', university: 'AAST Alexandria', completedTasks: 19, delta: 1 },
  { id: 'u-026', firstName: 'Maya', lastName: 'Sherine', title: 'Product Designer', university: 'AAST Cairo', completedTasks: 18, delta: 0 },
  { id: 'u-027', firstName: 'Mohanad', lastName: 'Aly', title: 'Mobile Engineer', university: 'AAST Alexandria', completedTasks: 17, delta: -1 },
  { id: 'u-028', firstName: 'Roa', lastName: 'Khalil', title: 'Fullstack Engineer', university: 'AAST Alexandria', completedTasks: 16, delta: 2 },
  { id: 'u-029', firstName: 'Khaled', lastName: 'Nabil', title: 'AI Engineer', university: 'AAST Cairo', completedTasks: 16, delta: 1 },
  { id: 'u-030', firstName: 'Sara', lastName: 'Reda', title: 'Frontend Engineer', university: 'AAST Smart Village', completedTasks: 15, delta: 0 },
  { id: 'u-031', firstName: 'Hossam', lastName: 'Wagdy', title: 'Backend Engineer', university: 'AAST Alexandria', completedTasks: 14, delta: -2 },
  { id: 'u-032', firstName: 'Aya', lastName: 'Mokhtar', title: 'UX Researcher', university: 'AAST Cairo', completedTasks: 14, delta: 3 },
  { id: 'u-033', firstName: 'Mazen', lastName: 'Fouad', title: 'Game Developer', university: 'AAST Alexandria', completedTasks: 13, delta: 0 },
  { id: 'u-034', firstName: 'Dina', lastName: 'Hesham', title: 'Frontend Engineer', university: 'AAST Cairo', completedTasks: 13, delta: 1 },
  { id: 'u-035', firstName: 'Belal', lastName: 'Sobhy', title: 'Data Engineer', university: 'AAST Alexandria', completedTasks: 12, delta: -1 },
  { id: 'u-036', firstName: 'Aisha', lastName: 'Hatem', title: 'Mobile Engineer', university: 'AAST Smart Village', completedTasks: 12, delta: 2 },
  { id: 'u-037', firstName: 'Galal', lastName: 'Anwar', title: 'Cloud Engineer', university: 'AAST Cairo', completedTasks: 11, delta: 0 },
  { id: 'u-038', firstName: 'Tia', lastName: 'Sabry', title: 'Product Designer', university: 'AAST Alexandria', completedTasks: 11, delta: -1 },
  { id: 'u-039', firstName: 'Amr', lastName: 'Zaki', title: 'Backend Engineer', university: 'AAST Alexandria', completedTasks: 10, delta: 4 },
  { id: 'u-040', firstName: 'Reem', lastName: 'Khairy', title: 'Frontend Engineer', university: 'AAST Cairo', completedTasks: 10, delta: 0 },
  { id: 'u-041', firstName: 'Ibrahim', lastName: 'Salah', title: 'Fullstack Engineer', university: 'AAST Smart Village', completedTasks: 9, delta: 1 },
  { id: 'u-042', firstName: 'Carla', lastName: 'Wael', title: 'UX Engineer', university: 'AAST Alexandria', completedTasks: 9, delta: -2 },
  { id: 'u-043', firstName: 'Marwa', lastName: 'Said', title: 'Data Analyst', university: 'AAST Cairo', completedTasks: 8, delta: 0 },
  { id: 'u-044', firstName: 'Sherif', lastName: 'Galal', title: 'iOS Engineer', university: 'AAST Alexandria', completedTasks: 8, delta: 2 },
  { id: 'u-045', firstName: 'Donia', lastName: 'Mido', title: 'Frontend Engineer', university: 'AAST Cairo', completedTasks: 7, delta: 1 },
  { id: 'u-046', firstName: 'Wael', lastName: 'Hamdy', title: 'Backend Engineer', university: 'AAST Alexandria', completedTasks: 7, delta: 0 },
  { id: 'u-047', firstName: 'Tasneem', lastName: 'Ahmed', title: 'Product Designer', university: 'AAST Smart Village', completedTasks: 6, delta: 3 },
  { id: 'u-048', firstName: 'Karam', lastName: 'Refaat', title: 'Mobile Engineer', university: 'AAST Cairo', completedTasks: 6, delta: -1 },
  { id: 'u-049', firstName: 'Lara', lastName: 'Yehia', title: 'Frontend Engineer', university: 'AAST Alexandria', completedTasks: 5, delta: 0 },
  { id: 'u-050', firstName: 'Anas', lastName: 'Helmy', title: 'Fullstack Engineer', university: 'AAST Cairo', completedTasks: 5, delta: 2 },
];

const buildEntries = (): LeaderboardEntry[] => {
  const sorted = [...SEED].sort((a, b) => {
    if (b.completedTasks !== a.completedTasks) {
      return b.completedTasks - a.completedTasks;
    }
    return a.id.localeCompare(b.id);
  });

  return sorted.map((seed, i) => {
    const tier = tierByTasks(seed.completedTasks);
    return {
      id: seed.id,
      firstName: seed.firstName,
      lastName: seed.lastName,
      title: seed.title,
      university: seed.university,
      avatarUrl: `https://api.dicebear.com/9.x/notionists/svg?seed=${seed.id}`,
      rank: i + 1,
      tier: tier.tier,
      tierName: tier.name,
      completedTasks: seed.completedTasks,
      delta: seed.delta,
    };
  });
};

const ALL_ENTRIES = buildEntries();
const TOTAL_STUDENTS = 1247;

export function mockLeaderboard(limit = 50): LeaderboardResponse {
  const entries = ALL_ENTRIES.slice(0, limit);
  const meEntry = ALL_ENTRIES.find((e) => e.id === 'me');

  const me = meEntry
    ? {
        rank: meEntry.rank,
        percentile: Math.max(
          0.1,
          Number(((meEntry.rank / TOTAL_STUDENTS) * 100).toFixed(1)),
        ),
        total: TOTAL_STUDENTS,
        delta: meEntry.delta,
      }
    : null;

  return {
    entries,
    total: TOTAL_STUDENTS,
    me,
  };
}
