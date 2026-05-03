import type {
  User, Project, Epic, Sprint, Issue, Notification,
  Repository, PullRequest, Commit, Version, Component,
  AutomationRule, TimelineMark, ActivitySignal
} from '@/types'

// ─── Users ───────────────────────────────────────────────────────────────────

export const USERS: User[] = [
  { id: 'u1', name: 'Alex Morgan', email: 'alex@company.com', avatarColor: '#7C22FF', initials: 'AM', role: 'admin', jobTitle: 'Engineering Lead' },
  { id: 'u2', name: 'Sam Rivera', email: 'sam@company.com', avatarColor: '#10B981', initials: 'SR', role: 'member', jobTitle: 'Senior Frontend Dev' },
  { id: 'u3', name: 'Jordan Kim', email: 'jordan@company.com', avatarColor: '#3B82F6', initials: 'JK', role: 'member', jobTitle: 'Backend Engineer' },
  { id: 'u4', name: 'Taylor Chen', email: 'taylor@company.com', avatarColor: '#F59E0B', initials: 'TC', role: 'member', jobTitle: 'Full-Stack Engineer' },
  { id: 'u5', name: 'Morgan Lee', email: 'morgan@company.com', avatarColor: '#EC4899', initials: 'ML', role: 'member', jobTitle: 'QA Engineer' },
  { id: 'u6', name: 'Casey Patel', email: 'casey@company.com', avatarColor: '#6366F1', initials: 'CP', role: 'viewer', jobTitle: 'Product Manager' },
  { id: 'u7', name: 'Riley Quinn', email: 'riley@company.com', avatarColor: '#06B6D4', initials: 'RQ', role: 'member', jobTitle: 'DevOps Lead' },
]

// ─── Projects ────────────────────────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    id: 'proj1', key: 'ATLAS', name: 'Atlas Platform',
    description: 'The global infrastructure orchestrator for high-concurrency cloud deployments.',
    type: 'scrum', avatarColor: '#7C22FF',
    lead: USERS[0], members: USERS,
    createdAt: '2024-01-15T09:00:00Z', updatedAt: '2024-05-20T14:30:00Z',
    issueCount: 154, activeSprintId: 'sp2'
  },
]

// ─── Epics ───────────────────────────────────────────────────────────────────

export const EPICS: Epic[] = [
  { id: 'e1', projectId: 'proj1', key: 'ATL-E1', title: 'Holographic UI Engine', color: '#7C22FF', startDate: '2024-03-01', dueDate: '2024-06-15', progress: 88, status: 'in_progress', description: 'Next-gen visualization layer for real-time orchestration.' },
  { id: 'e2', projectId: 'proj1', key: 'ATL-E2', title: 'Neural Compute Gateway', color: '#10B981', startDate: '2024-04-10', dueDate: '2024-07-20', progress: 42, status: 'in_progress', description: 'AI-driven traffic routing and resource optimization.' },
  { id: 'e3', projectId: 'proj1', key: 'ATL-E3', title: 'Global Mesh Security', color: '#3B82F6', startDate: '2024-05-01', dueDate: '2024-08-30', progress: 15, status: 'in_progress', description: 'Zero-trust architecture for multi-region data sovereignty.' },
  { id: 'e4', projectId: 'proj1', key: 'ATL-E4', title: 'Quantum Storage Layer', color: '#F59E0B', startDate: '2024-06-15', dueDate: '2024-09-30', progress: 0, status: 'todo', description: 'Ultra-low latency data persistence for mission-critical apps.' },
  { id: 'e5', projectId: 'proj1', key: 'ATL-E5', title: 'Bio-Metric Identity v4', color: '#EC4899', startDate: '2024-04-20', dueDate: '2024-06-10', progress: 94, status: 'in_progress', description: 'Advanced biometric handshake and session integrity.' },
  { id: 'e6', projectId: 'proj1', key: 'ATL-E6', title: 'Autonomous QA Bot', color: '#6366F1', startDate: '2024-07-01', dueDate: '2024-11-15', progress: 0, status: 'todo', description: 'Self-healing test suites and predictive regression analysis.' },
  { id: 'e7', projectId: 'proj1', key: 'ATL-E7', title: 'Edge Analytics Pulse', color: '#06B6D4', startDate: '2024-03-15', dueDate: '2024-05-10', progress: 100, status: 'done', description: 'Real-time telemetry from edge nodes globally.' },
  { id: 'e8', projectId: 'proj1', key: 'ATL-E8', title: 'Synthethic Data Gen', color: '#8B5CF6', startDate: '2024-05-20', dueDate: '2024-08-15', progress: 10, status: 'in_progress', description: 'Privacy-preserving mock data generation for dev environments.' },
  { id: 'e9', projectId: 'proj1', key: 'ATL-E9', title: 'Orchestrator Mobile', color: '#F43F5E', startDate: '2024-08-01', dueDate: '2024-12-20', progress: 0, status: 'todo', description: 'Control the entire mesh from a holographic mobile interface.' },
  { id: 'e10', projectId: 'proj1', key: 'ATL-E10', title: 'Legacy Bridge Pro', color: '#14B8A6', startDate: '2024-02-01', dueDate: '2024-04-30', progress: 100, status: 'done', description: 'Seamless integration with existing enterprise stacks.' },
]

// ─── Timeline Marks ──────────────────────────────────────────────────────────

export const TIMELINE_MARKS: TimelineMark[] = [
  { id: 'tm1', epicId: 'e1', startDate: '2024-03-01', endDate: '2024-06-15', progress: 88 },
  { id: 'tm2', epicId: 'e2', startDate: '2024-04-10', endDate: '2024-07-20', progress: 42, dependencies: ['e1'] },
  { id: 'tm3', epicId: 'e3', startDate: '2024-05-01', endDate: '2024-08-30', progress: 15, dependencies: ['e2', 'e5'] },
  { id: 'tm4', epicId: 'e4', startDate: '2024-06-15', endDate: '2024-09-30', progress: 0, dependencies: ['e3'] },
  { id: 'tm5', epicId: 'e5', startDate: '2024-04-20', endDate: '2024-06-10', progress: 94, dependencies: ['e1'] },
  { id: 'tm6', epicId: 'e6', startDate: '2024-07-01', endDate: '2024-11-15', progress: 0, dependencies: ['e4', 'e8'] },
  { id: 'tm7', epicId: 'e7', startDate: '2024-03-15', endDate: '2024-05-10', progress: 100 },
  { id: 'tm8', epicId: 'e8', startDate: '2024-05-20', endDate: '2024-08-15', progress: 10, dependencies: ['e2'] },
  { id: 'tm9', epicId: 'e9', startDate: '2024-08-01', endDate: '2024-12-20', progress: 0, dependencies: ['e1'] },
  { id: 'tm10', epicId: 'e10', startDate: '2024-02-01', endDate: '2024-04-30', progress: 100 },
]

// ─── Sprints ─────────────────────────────────────────────────────────────────

export const SPRINTS: Sprint[] = [
  { id: 'sp0', projectId: 'proj1', name: 'Vector Pre-Alpha', status: 'completed', startDate: '2024-03-04', endDate: '2024-03-17', issueIds: [], velocity: 28, createdAt: '2024-03-01T09:00:00Z', durationDays: 14, completedSP: 28, plannedSP: 32 },
  { id: 'sp00', projectId: 'proj1', name: 'Vector Alpha-0', status: 'completed', startDate: '2024-03-18', endDate: '2024-03-31', issueIds: [], velocity: 34, createdAt: '2024-03-15T09:00:00Z', durationDays: 14, completedSP: 34, plannedSP: 36 },
  { id: 'sp1', projectId: 'proj1', name: 'Vector Alpha', status: 'completed', startDate: '2024-04-01', endDate: '2024-04-14', issueIds: ['i1', 'i2', 'i3'], velocity: 42, createdAt: '2024-03-25T09:00:00Z', durationDays: 14, completedSP: 42, plannedSP: 45 },
  { id: 'sp2', projectId: 'proj1', name: 'Vector Beta (Current)', status: 'active', startDate: '2024-04-15', endDate: '2024-04-28', issueIds: ['i4', 'i5', 'i6', 'i7'], createdAt: '2024-04-10T09:00:00Z', durationDays: 14, plannedSP: 39 },
  { id: 'sp3', projectId: 'proj1', name: 'Vector Gamma', status: 'future', issueIds: [], createdAt: '2024-04-24T09:00:00Z', durationDays: 14 },
]

// ─── Issues ───────────────────────────────────────────────────────────────────

export const ALL_ISSUES: Issue[] = [
  { id: 'i1', key: 'ATL-1', projectId: 'proj1', title: 'Initialize 3D Shader Pipeline', type: 'story', status: 'done', priority: 'highest', assignee: USERS[1], reporter: USERS[0], epicId: 'e1', sprintId: 'sp1', storyPoints: 8, createdAt: '2024-03-01T10:00:00Z', updatedAt: '2024-04-10T16:00:00Z', attachmentCount: 4, commentCount: 12, subtaskIds: [], labels: ['3d', 'performance'], linkedIssueIds: [], fixVersions: ['v1.0'], components: [], rank: 1 },
  { id: 'i2', key: 'ATL-2', projectId: 'proj1', title: 'Neural Routing v1 logic', type: 'task', status: 'done', priority: 'high', assignee: USERS[2], reporter: USERS[0], epicId: 'e2', sprintId: 'sp1', storyPoints: 5, createdAt: '2024-03-05T10:00:00Z', updatedAt: '2024-04-12T16:00:00Z', attachmentCount: 2, commentCount: 8, subtaskIds: [], labels: ['ai'], linkedIssueIds: [], fixVersions: ['v1.0'], components: [], rank: 2 },
  { id: 'i3', key: 'ATL-3', projectId: 'proj1', title: 'Biometric Handshake UI', type: 'story', status: 'done', priority: 'medium', assignee: USERS[3], reporter: USERS[0], epicId: 'e5', sprintId: 'sp1', storyPoints: 3, createdAt: '2024-03-10T10:00:00Z', updatedAt: '2024-04-14T16:00:00Z', attachmentCount: 1, commentCount: 5, subtaskIds: [], labels: ['ui'], linkedIssueIds: [], fixVersions: ['v1.0'], components: [], rank: 3 },
  { id: 'i4', key: 'ATL-4', projectId: 'proj1', title: 'Global Mesh Handshake', type: 'story', status: 'in_progress', priority: 'highest', assignee: USERS[2], reporter: USERS[0], epicId: 'e3', sprintId: 'sp2', storyPoints: 13, createdAt: '2024-04-15T10:00:00Z', updatedAt: '2024-04-15T16:00:00Z', attachmentCount: 0, commentCount: 2, subtaskIds: [], labels: ['security'], linkedIssueIds: [], fixVersions: [], components: [], rank: 4 },
  { id: 'i5', key: 'ATL-5', projectId: 'proj1', title: 'Quantum Encryption Node', type: 'task', status: 'in_progress', priority: 'high', assignee: USERS[0], reporter: USERS[0], epicId: 'e4', sprintId: 'sp2', storyPoints: 21, createdAt: '2024-04-16T10:00:00Z', updatedAt: '2024-04-16T16:00:00Z', attachmentCount: 3, commentCount: 7, subtaskIds: [], labels: ['cryptography'], linkedIssueIds: [], fixVersions: [], components: [], rank: 5 },
  { id: 'i6', key: 'ATL-6', projectId: 'proj1', title: 'Edge Telemetry Fix', type: 'bug', status: 'todo', priority: 'medium', assignee: USERS[4], reporter: USERS[5], epicId: 'e7', sprintId: 'sp2', storyPoints: 2, createdAt: '2024-04-17T10:00:00Z', updatedAt: '2024-04-17T16:00:00Z', attachmentCount: 1, commentCount: 1, subtaskIds: [], labels: ['fix'], linkedIssueIds: [], fixVersions: [], components: [], rank: 6 },
]

export const REPOSITORIES: Repository[] = [
  { id: 'repo1', projectId: 'proj1', name: 'atlas-core-mesh', url: 'https://github.com/atlas/core-mesh', provider: 'github', lastActivity: '2024-04-17T15:30:00Z', activePRCount: 14, branchCount: 32, commitCount: 2450, isPrivate: true },
]

export const AUTOMATION_RULES: AutomationRule[] = [
  { id: 'rule1', projectId: 'proj1', name: 'Auto-Triage Quantum', description: 'When a quantum issue is created, assign to Riley.', isEnabled: true, trigger: { type: 'issue_created', config: {} }, conditions: [{ type: 'labels_include', config: { labels: ['quantum'] } } as any], actions: [{ type: 'assign_to', config: { userId: 'u7' } }] },
]

export const ACTIVITY_SIGNALS: ActivitySignal[] = [
  { id: 'as1', userId: 'u1', issueKey: 'ATL-4', type: 'status_change', oldValue: 'todo', newValue: 'in_progress', timestamp: '2024-04-17T15:30:00Z' },
]

export const VERSIONS: Version[] = [
  { id: 'v1', projectId: 'proj1', name: 'v5.0-Stellar', status: 'unreleased', releaseDate: '2024-06-30', progress: 45 },
]

export const COMPONENTS: Component[] = [
  { id: 'c1', projectId: 'proj1', name: 'mesh-kernel', description: 'The core resource orchestration kernel.' },
]

export const NOTIFICATIONS: Notification[] = []
export const PULL_REQUESTS: PullRequest[] = []
export const COMMITS: Commit[] = []
