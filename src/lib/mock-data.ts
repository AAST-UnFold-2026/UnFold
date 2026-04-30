import type {
  User, Project, Epic, Sprint, Issue, Comment, Activity, Notification,
  Repository, PullRequest, Commit, Version, Component,
  AutomationRule, TimelineMark, ActivitySignal
} from '@/types'

// ─── Users ───────────────────────────────────────────────────────────────────

export const USERS: User[] = [
  {
    id: 'u1', name: 'Alex Morgan', email: 'alex@company.com',
    avatarColor: '#0052CC', initials: 'AM', role: 'admin',
    timezone: 'America/New_York', jobTitle: 'Engineering Lead'
  },
  {
    id: 'u2', name: 'Sam Rivera', email: 'sam@company.com',
    avatarColor: '#36B37E', initials: 'SR', role: 'member',
    timezone: 'America/Los_Angeles', jobTitle: 'Senior Frontend Dev'
  },
  {
    id: 'u3', name: 'Jordan Kim', email: 'jordan@company.com',
    avatarColor: '#FF5630', initials: 'JK', role: 'member',
    timezone: 'Europe/London', jobTitle: 'Backend Engineer'
  },
  {
    id: 'u4', name: 'Taylor Chen', email: 'taylor@company.com',
    avatarColor: '#6554C0', initials: 'TC', role: 'member',
    timezone: 'Asia/Singapore', jobTitle: 'Full-Stack Engineer'
  },
  {
    id: 'u5', name: 'Morgan Lee', email: 'morgan@company.com',
    avatarColor: '#00B8D9', initials: 'ML', role: 'member',
    timezone: 'America/Chicago', jobTitle: 'QA Engineer'
  },
  {
    id: 'u6', name: 'Casey Patel', email: 'casey@company.com',
    avatarColor: '#FF991F', initials: 'CP', role: 'viewer',
    timezone: 'America/Denver', jobTitle: 'Product Manager'
  },
]

// ─── Projects ────────────────────────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    id: 'proj1', key: 'PROJ', name: 'Atlas Platform',
    description: 'Core product platform — auth, billing, user management, and infrastructure.',
    type: 'scrum', avatarColor: '#0052CC',
    lead: USERS[0], members: USERS,
    createdAt: '2024-01-15T09:00:00Z', updatedAt: '2024-05-20T14:30:00Z',
    issueCount: 48, activeSprintId: 'sp2'
  },
  {
    id: 'proj2', key: 'FE', name: 'Frontend App',
    description: 'React-based web application. Design system, component library, and all user-facing views.',
    type: 'scrum', avatarColor: '#36B37E',
    lead: USERS[1], members: [USERS[1], USERS[3], USERS[4], USERS[5]],
    createdAt: '2024-02-01T09:00:00Z', updatedAt: '2024-05-18T11:00:00Z',
    issueCount: 32, activeSprintId: 'sp4'
  },
]

// ─── Epics ───────────────────────────────────────────────────────────────────

export const EPICS: Epic[] = [
  { id: 'e1', projectId: 'proj1', key: 'PROJ-E1', title: 'User Authentication v2', color: '#0052CC', startDate: '2024-04-01', dueDate: '2024-06-30', progress: 65, status: 'in_progress', description: 'Upgrading auth system to support multi-factor and session revocation.' },
  { id: 'e2', projectId: 'proj1', key: 'PROJ-E2', title: 'Billing & Subscriptions', color: '#36B37E', startDate: '2024-05-01', dueDate: '2024-07-31', progress: 30, status: 'in_progress', description: 'Integration with Stripe for global billing management.' },
  { id: 'e3', projectId: 'proj1', key: 'PROJ-E3', title: 'Mobile App Foundation', color: '#6554C0', startDate: '2024-05-15', dueDate: '2024-08-15', progress: 10, status: 'todo', description: 'Initial setup for React Native mobile application.' },
]

// ─── Timeline Marks ──────────────────────────────────────────────────────────

export const TIMELINE_MARKS: TimelineMark[] = [
  { id: 'tm1', epicId: 'e1', startDate: '2024-04-01', endDate: '2024-06-30', progress: 65 },
  { id: 'tm2', epicId: 'e2', startDate: '2024-05-05', endDate: '2024-07-20', progress: 30 },
  { id: 'tm3', epicId: 'e3', startDate: '2024-05-15', endDate: '2024-08-10', progress: 10 },
]

// ─── Automation Rules ────────────────────────────────────────────────────────

export const AUTOMATION_RULES: AutomationRule[] = [
  {
    id: 'rule1', projectId: 'proj1', name: 'Auto-Assign Bugs', 
    description: 'When a bug is created, assign it to the QA Lead.',
    isEnabled: true,
    trigger: { type: 'issue_created', config: {} },
    conditions: [{ type: 'type_is', config: { type: 'bug' } }],
    actions: [{ type: 'assign_to', config: { userId: 'u5' } }]
  },
  {
    id: 'rule2', projectId: 'proj1', name: 'Close Parent on Subtasks Done', 
    description: 'When all subtasks are done, move parent to In Review.',
    isEnabled: false,
    trigger: { type: 'status_changed', config: { status: 'done' } },
    conditions: [],
    actions: [{ type: 'change_status', config: { status: 'in_review' } }]
  }
]

// ─── Activity Signals ────────────────────────────────────────────────────────

export const ACTIVITY_SIGNALS: ActivitySignal[] = [
  { id: 'as1', userId: 'u1', issueKey: 'PROJ-42', type: 'status_change', oldValue: 'todo', newValue: 'in_progress', timestamp: '2024-05-14T15:30:00Z' },
  { id: 'as2', userId: 'u2', issueKey: 'PROJ-43', type: 'comment', newValue: 'Looked into the OAuth issue, fixed in PR #12', timestamp: '2024-05-14T14:20:00Z' },
]

// ─── Versions & Components ───────────────────────────────────────────────────

export const VERSIONS: Version[] = [
  { id: 'v1', projectId: 'proj1', name: 'v2.3.0', status: 'unreleased', releaseDate: '2024-06-15', progress: 45 },
  { id: 'v2', projectId: 'proj1', name: 'v2.4.0', status: 'unreleased', releaseDate: '2024-07-15', progress: 10 },
]

export const COMPONENTS: Component[] = [
  { id: 'c1', projectId: 'proj1', name: 'auth-service', description: 'Handles all authentication and authorization logic.' },
  { id: 'c2', projectId: 'proj1', name: 'billing-service', description: 'Handles payments, invoices, and subscriptions.' },
]

// ─── Sprints ─────────────────────────────────────────────────────────────────

export const SPRINTS: Sprint[] = [
  {
    id: 'sp1', projectId: 'proj1', name: 'Sprint 8', goal: 'Complete OAuth integration',
    status: 'completed', startDate: '2024-04-22', endDate: '2024-05-05',
    issueIds: ['i5', 'i6', 'i7'], velocity: 34, createdAt: '2024-04-20T09:00:00Z'
  },
  {
    id: 'sp2', projectId: 'proj1', name: 'Sprint 9', goal: 'Finalize 2FA and session UI',
    status: 'active', startDate: '2024-05-06', endDate: '2024-05-19',
    issueIds: ['i1', 'i2', 'i3', 'i4'], createdAt: '2024-05-04T09:00:00Z'
  },
]

// ─── Issues ───────────────────────────────────────────────────────────────────

export const ISSUES: Issue[] = [
  {
    id: 'i1', key: 'PROJ-42', projectId: 'proj1',
    title: 'Implement TOTP-based two-factor authentication',
    description: `## Overview\nUsers must be able to enroll in and use time-based one-time passwords (TOTP) for 2FA.`,
    type: 'story', status: 'in_progress', priority: 'high',
    assignee: USERS[2], reporter: USERS[0],
    epicId: 'e1', sprintId: 'sp2', subtaskIds: [],
    labels: ['security', 'auth'], storyPoints: 8,
    linkedIssueIds: [], attachmentCount: 2, commentCount: 4,
    rank: 1, createdAt: '2024-05-01T10:00:00Z', updatedAt: '2024-05-14T16:00:00Z',
    fixVersions: ['v2.3.0'], components: ['auth-service'],
  },
]

export const ALL_ISSUES = [...ISSUES]

export const NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 'u1', type: 'assigned', title: 'You were assigned PROJ-46', body: 'Integrate Stripe Billing API', issueKey: 'PROJ-46', isRead: false, createdAt: '2024-05-14T10:00:00Z' },
]

export const REPOSITORIES: Repository[] = [
  { id: 'repo1', projectId: 'proj1', name: 'unfold-platform-core', url: 'https://github.com/unfold/platform-core', provider: 'github', lastActivity: '2024-05-14T15:30:00Z', activePRCount: 3, branchCount: 12, commitCount: 842, isPrivate: true },
]

export const PULL_REQUESTS: PullRequest[] = []
export const COMMITS: Commit[] = []
