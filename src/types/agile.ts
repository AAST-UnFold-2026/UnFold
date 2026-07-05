export type IssueType = 'story' | 'task' | 'bug' | 'epic' | 'subtask';
export type IssueStatus = 'todo' | 'in_progress' | 'in_review' | 'done' | (string & {});
export type IssuePriority = 'lowest' | 'low' | 'medium' | 'high' | 'highest' | 'critical';
export type MoSCoWPriority = 'must' | 'should' | 'could' | 'wont';

export interface AcceptanceCriterion {
  id: string;
  given: string;
  when: string;
  then: string;
  isDone: boolean;
}

export interface VelocityStats {
  sprints: Array<{ name: string; completed: number; planned: number }>;
  average: number;
  isStabilised: boolean;
  stdDeviation: number;
  recommendedRange: [number, number];
  trend: 'up' | 'down' | 'stable';
}

export interface User {
  id: string;
  name: string;
  fullName?: string;
  email: string;
  avatarUrl?: string;
  avatarColor?: string;
  initials?: string;
  role: string;
  timezone?: string;
  jobTitle?: string;
}

export interface Component {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  lead?: User;
}

export interface Version {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  releaseDate?: string;
  status: 'unreleased' | 'released' | 'archived';
  progress: number;
}

export interface Project {
  id: string;
  key: string;
  name: string;
  description?: string;
  type: 'scrum' | 'kanban';
  avatarColor?: string;
  lead: User;
  members: User[];
  createdAt: string;
  updatedAt: string;
  issueCount: number;
  activeSprintId?: string;
}

export interface Epic {
  id: string;
  projectId: string;
  key: string;
  title: string;
  color: string;
  startDate?: string;
  dueDate?: string;
  progress: number;
  status: 'todo' | 'in_progress' | 'done';
  description?: string;
}

export interface Sprint {
  id: string;
  projectId: string;
  name: string;
  goal?: string;
  status: 'active' | 'completed' | 'future' | 'planned';
  startDate?: string;
  endDate?: string;
  issueIds: string[];
  velocity?: number;
  createdAt: string;
  durationDays: number;
  plannedSP?: number;
  completedSP?: number;
}

export interface IssueSubmissionData {
  status: 'submitted' | 'approved' | 'rejected' | 'reviewed' | string;
  submissionDescription?: string;
  reviewFeedback?: string;
  submittedAt?: string;
}

export interface Issue {
  id: string;
  key: string;
  projectId: string;
  title: string;
  description?: string;
  type: IssueType;
  status: IssueStatus;
  priority: IssuePriority;
  assignee?: User;
  reporter: User;
  epicId?: string;
  sprintId?: string;
  parentId?: string;
  subtaskIds: string[];
  labels: string[];
  storyPoints?: number;
  linkedIssueIds: string[];
  attachmentCount: number;
  commentCount: number;
  rank: number;
  createdAt: string;
  updatedAt: string;
  fixVersions: string[];
  components: string[];
  dueDate?: string;
  acceptanceCriteria?: AcceptanceCriterion[];
  moscowPriority?: MoSCoWPriority;
  submissionData?: IssueSubmissionData;
}

export interface AutomationRule {
  id: string;
  projectId: string;
  name: string;
  description: string;
  isEnabled: boolean;
  trigger: {
    type: 'issue_moved' | 'issue_created' | 'status_changed';
    config: any;
  };
  conditions: Array<{
    type: 'status_is' | 'priority_is' | 'type_is';
    config: any;
  }>;
  actions: Array<{
    type: 'change_status' | 'assign_to' | 'add_comment';
    config: any;
  }>;
}

export interface TimelineMark {
  id: string;
  epicId: string;
  startDate: string;
  endDate: string;
  progress: number;
  dependencies?: string[];
}

export interface ActivitySignal {
  id: string;
  userId: string;
  issueKey: string;
  type: 'status_change' | 'comment' | 'assignment' | 'creation';
  oldValue?: string;
  newValue?: string;
  timestamp: string;
}

export interface Repository {
  id: string;
  projectId: string;
  name: string;
  url: string;
  provider: 'github' | 'gitlab' | 'bitbucket';
  lastActivity: string;
  activePRCount: number;
  branchCount: number;
  commitCount: number;
  isPrivate: boolean;
}

export interface PullRequest {
  id: string;
  projectId: string;
  repoId: string;
  issueKey: string;
  title: string;
  author: User;
  status: 'open' | 'merged' | 'declined';
  url: string;
  createdAt: string;
  updatedAt: string;
}

export interface Commit {
  id: string;
  projectId: string;
  repoId: string;
  issueKey: string;
  hash: string;
  message: string;
  author: User;
  createdAt: string;
}

export interface IssueFilter {
  assigneeIds: string[];
  types: IssueType[];
  priorities: IssuePriority[];
  epicIds: string[];
  labels: string[];
  sprintIds: string[];
  statusIds: IssueStatus[];
  searchText: string;
  onlyMyIssues: boolean;
  onlyUnassigned: boolean;
  moscowPriorities?: MoSCoWPriority[];
}

export interface BoardColumn {
  id: string;
  title: string;
  status: IssueStatus;
  color: string;
  issueIds: string[];
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}

export interface SprintChartDataPoint {
  day: number;
  date: string;
  idealRemaining: number;
  actualRemaining: number;
  totalScope: number;
  completedSP: number;
  isFuture: boolean;
}

export interface SprintChartData {
  sprintId: string;
  totalPlannedSP: number;
  totalCompletedSP: number;
  daysTotal: number;
  daysElapsed: number;
  completionPercentage: number;
  dataPoints: SprintChartDataPoint[];
}
