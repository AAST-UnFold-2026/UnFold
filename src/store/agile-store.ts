import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { 
  Issue, Sprint, Project, Epic, IssueFilter, IssueStatus, BoardColumn,
  Repository, PullRequest, Commit, Version, Component,
  AutomationRule, TimelineMark, ActivitySignal
} from '@/types'
import {
  PROJECTS, SPRINTS, ALL_ISSUES, EPICS, USERS, NOTIFICATIONS,
  REPOSITORIES, PULL_REQUESTS, COMMITS, VERSIONS, COMPONENTS,
  AUTOMATION_RULES, TIMELINE_MARKS, ACTIVITY_SIGNALS
} from '@/lib/mock-data'

// ─── Default filter ───────────────────────────────────────────────────────────

const DEFAULT_FILTER: IssueFilter = {
  assigneeIds: [], types: [], priorities: [], epicIds: [],
  labels: [], sprintIds: [], statusIds: [], searchText: '',
  onlyMyIssues: false, onlyUnassigned: false,
}

// ─── Board columns config ─────────────────────────────────────────────────────

export const BOARD_COLUMNS: BoardColumn[] = [
  { id: 'col-todo',        title: 'To Do',      status: 'todo',        color: '#DFE1E6', issueIds: [] },
  { id: 'col-inprogress',  title: 'In Progress', status: 'in_progress', color: '#0052CC', issueIds: [] },
  { id: 'col-inreview',    title: 'In Review',   status: 'in_review',   color: '#FF991F', issueIds: [] },
  { id: 'col-done',        title: 'Done',        status: 'done',        color: '#36B37E', issueIds: [] },
]

type AgileTab = 'summary' | 'board' | 'backlog' | 'code' | 'reports' | 'issues' | 'timeline' | 'automation' | 'settings';

// ─── Store interface ──────────────────────────────────────────────────────────

interface AgileStore {
  // ─ Data
  projects: Project[]
  currentProjectId: string
  sprints: Sprint[]
  issues: Issue[]
  epics: Epic[]
  currentUserId: string
  repositories: Repository[]
  pullRequests: PullRequest[]
  commits: Commit[]
  versions: Version[]
  components: Component[]
  automationRules: AutomationRule[]
  timelineMarks: TimelineMark[]
  activitySignals: ActivitySignal[]
  users: User[]

  // ─ UI State
  activeTab: AgileTab
  activeSprintId: string | null
  selectedIssueId: string | null
  isIssueModalOpen: boolean
  isCreateIssueModalOpen: boolean
  isCreateProjectModalOpen: boolean
  createIssueDefaultStatus: IssueStatus | null
  boardFilter: IssueFilter
  backlogFilter: IssueFilter
  isSidebarCollapsed: boolean
  notificationCount: number

  // ─ Selectors (derived)
  currentProject: () => Project | undefined
  currentSprints: () => Sprint[]
  projectIssues: (projectId?: string) => Issue[]
  backlogIssues: () => Issue[]
  sprintIssues: (sprintId: string) => Issue[]
  boardColumns: () => BoardColumn[]
  filteredBoardIssues: () => BoardColumn[]
  getIssue: (id: string) => Issue | undefined
  getEpicsForProject: () => Epic[]
  getProjectRepos: () => Repository[]
  getProjectPRs: () => PullRequest[]
  getProjectCommits: () => Commit[]
  getProjectVersions: () => Version[]
  getProjectComponents: () => Component[]
  getProjectAutomationRules: () => AutomationRule[]
  getProjectTimeline: () => TimelineMark[]
  getProjectActivity: () => ActivitySignal[]

  // ─ Actions
  setActiveTab: (tab: AgileTab) => void
  setCurrentProject: (id: string) => void
  updateIssueStatus: (issueId: string, status: IssueStatus) => void
  moveIssueToSprint: (issueId: string, sprintId: string | null) => void
  reorderBacklog: (issueId: string, overIssueId: string, sprintId: string | null) => void
  createProject: (data: { name: string, key: string, type: 'scrum' | 'kanban' }) => Project
  createIssue: (data: Partial<Issue>) => Issue
  updateIssue: (issueId: string, data: Partial<Issue>) => void
  deleteIssue: (issueId: string) => void
  selectIssue: (id: string | null) => void
  openCreateIssue: (status?: IssueStatus) => void
  closeCreateIssue: () => void
  toggleCreateProjectModal: (open?: boolean) => void
  setBoardFilter: (filter: Partial<IssueFilter>) => void
  setBacklogFilter: (filter: Partial<IssueFilter>) => void
  clearBoardFilter: () => void
  clearBacklogFilter: () => void
  toggleSidebar: () => void
  startSprint: (sprintId: string) => void
  completeSprint: (sprintId: string) => void
  createSprint: (projectId: string) => void
  markNotificationsRead: () => void
  toggleAutomationRule: (ruleId: string) => void
  addActivitySignal: (signal: Omit<ActivitySignal, 'id' | 'timestamp'>) => void
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useAgileStore = create<AgileStore>()(
  devtools((set, get) => ({
    projects: PROJECTS,
    currentProjectId: PROJECTS[0].id,
    sprints: SPRINTS,
    issues: ALL_ISSUES,
    epics: EPICS,
    repositories: REPOSITORIES,
    pullRequests: PULL_REQUESTS,
    commits: COMMITS,
    versions: VERSIONS,
    components: COMPONENTS,
    automationRules: AUTOMATION_RULES,
    timelineMarks: TIMELINE_MARKS,
    activitySignals: ACTIVITY_SIGNALS,
    users: USERS,
    currentUserId: USERS[0].id,
    activeTab: 'board',
    activeSprintId: PROJECTS[0].activeSprintId ?? null,
    selectedIssueId: null,
    isIssueModalOpen: false,
    isCreateIssueModalOpen: false,
    isCreateProjectModalOpen: false,
    createIssueDefaultStatus: null,
    boardFilter: DEFAULT_FILTER,
    backlogFilter: DEFAULT_FILTER,
    isSidebarCollapsed: false,
    notificationCount: NOTIFICATIONS.filter(n => !n.isRead).length,

    // ─ Selectors ───────────────────────────────────────────────────────────

    currentProject: () => {
      return get().projects.find(p => p.id === get().currentProjectId)
    },

    currentSprints: () => {
      return get().sprints.filter(s => s.projectId === get().currentProjectId)
    },

    projectIssues: (projectId?: string) => {
      const pid = projectId ?? get().currentProjectId
      return get().issues.filter(i => i.projectId === pid)
    },

    backlogIssues: () => {
      const { issues, currentProjectId, backlogFilter } = get()
      let result = issues.filter(i =>
        i.projectId === currentProjectId &&
        !i.sprintId &&
        i.type !== 'subtask'
      )
      return applyFilter(result, backlogFilter)
    },

    sprintIssues: (sprintId: string) => {
      const { issues } = get()
      return issues.filter(i => i.sprintId === sprintId && i.type !== 'subtask')
    },

    boardColumns: () => {
      const { issues, currentProjectId } = get()
      const activeSprint = get().sprints.find(
        s => s.projectId === currentProjectId && s.status === 'active'
      )
      const sprintIssues = activeSprint
        ? issues.filter(i => i.sprintId === activeSprint.id && i.type !== 'subtask')
        : []

      return BOARD_COLUMNS.map(col => ({
        ...col,
        issueIds: sprintIssues
          .filter(i => i.status === col.status)
          .sort((a, b) => a.rank - b.rank)
          .map(i => i.id),
      }))
    },

    filteredBoardIssues: () => {
      const { issues, currentProjectId, boardFilter } = get()
      const activeSprint = get().sprints.find(
        s => s.projectId === currentProjectId && s.status === 'active'
      )
      const sprintIssues = activeSprint
        ? issues.filter(i => i.sprintId === activeSprint.id && i.type !== 'subtask')
        : []

      const filtered = applyFilter(sprintIssues, boardFilter)

      return BOARD_COLUMNS.map(col => ({
        ...col,
        issueIds: filtered
          .filter(i => i.status === col.status)
          .sort((a, b) => a.rank - b.rank)
          .map(i => i.id),
      }))
    },

    getIssue: (id: string) => get().issues.find(i => i.id === id),

    getEpicsForProject: () => {
      return get().epics.filter(e => e.projectId === get().currentProjectId)
    },

    getProjectRepos: () => {
      return get().repositories.filter(r => r.projectId === get().currentProjectId)
    },

    getProjectPRs: () => {
      return get().pullRequests.filter(pr => pr.projectId === get().currentProjectId)
    },

    getProjectCommits: () => {
      return get().commits.filter(c => c.projectId === get().currentProjectId)
    },

    getProjectVersions: () => {
      return get().versions.filter(v => v.projectId === get().currentProjectId)
    },

    getProjectComponents: () => {
      return get().components.filter(c => c.projectId === get().currentProjectId)
    },

    getProjectAutomationRules: () => {
      return get().automationRules.filter(r => r.projectId === get().currentProjectId)
    },

    getProjectTimeline: () => {
      return get().timelineMarks.filter(tm => 
        get().epics.some(e => e.id === tm.epicId && e.projectId === get().currentProjectId)
      )
    },

    getProjectActivity: () => {
      return get().activitySignals.filter(as => 
        get().issues.some(i => i.key === as.issueKey && i.projectId === get().currentProjectId)
      ).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    },

    // ─ Actions ─────────────────────────────────────────────────────────────

    setActiveTab: (tab: AgileTab) => set({ activeTab: tab }),

    setCurrentProject: (id: string) => {
      const project = get().projects.find(p => p.id === id)
      set({
        currentProjectId: id,
        activeSprintId: project?.activeSprintId ?? null,
        selectedIssueId: null,
        isIssueModalOpen: false,
        boardFilter: DEFAULT_FILTER,
        backlogFilter: DEFAULT_FILTER,
        activeTab: 'board'
      })
    },

    updateIssueStatus: (issueId: string, status: IssueStatus) => {
      const issue = get().issues.find(i => i.id === issueId)
      if (!issue) return

      const oldValue = issue.status
      set(state => ({
        issues: state.issues.map(i =>
          i.id === issueId
            ? { ...i, status, updatedAt: new Date().toISOString() }
            : i
        )
      }))

      get().addActivitySignal({
        userId: get().currentUserId,
        issueKey: issue.key,
        type: 'status_change',
        oldValue,
        newValue: status
      })
    },

    moveIssueToSprint: (issueId: string, sprintId: string | null) => {
      set(state => ({
        issues: state.issues.map(i =>
          i.id === issueId
            ? { ...i, sprintId: sprintId ?? undefined, updatedAt: new Date().toISOString() }
            : i
        )
      }))
    },

    reorderBacklog: (issueId: string, overIssueId: string, sprintId: string | null) => {
      set(state => {
        const issues = [...state.issues]
        const draggedIndex = issues.findIndex(i => i.id === issueId)
        const overIndex = issues.findIndex(i => i.id === overIssueId)
        if (draggedIndex === -1 || overIndex === -1) return state

        const [dragged] = issues.splice(draggedIndex, 1)
        const updatedDragged = {
          ...dragged,
          sprintId: sprintId ?? undefined,
          rank: overIndex,
          updatedAt: new Date().toISOString(),
        }
        issues.splice(overIndex, 0, updatedDragged)

        return { issues }
      })
    },

    createProject: (data: { name: string, key: string, type: 'scrum' | 'kanban' }) => {
      const newProject: Project = {
        id: `proj${Date.now()}`,
        name: data.name,
        key: data.key,
        type: data.type,
        lead: USERS[0],
        members: [USERS[0]],
        issueCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        avatarColor: '#'+(Math.random()*0xFFFFFF<<0).toString(16)
      }
      set(state => ({ 
        projects: [...state.projects, newProject],
        isCreateProjectModalOpen: false 
      }))
      return newProject
    },

    createIssue: (data: Partial<Issue>) => {
      const { issues, currentProjectId, projects } = get()
      const project = projects.find(p => p.id === (data.projectId || currentProjectId))
      const issueCount = issues.filter(i => i.projectId === (data.projectId || currentProjectId)).length + 1
      const newIssue: Issue = {
        id: `i${Date.now()}`,
        key: `${project?.key || 'TASK'}-${issueCount}`,
        projectId: data.projectId || currentProjectId,
        title: data.title ?? 'New Issue',
        description: data.description,
        type: data.type ?? 'task',
        status: data.status ?? 'todo',
        priority: data.priority ?? 'medium',
        assignee: data.assignee,
        reporter: USERS[0],
        epicId: data.epicId,
        sprintId: data.sprintId,
        subtaskIds: [],
        labels: data.labels ?? [],
        storyPoints: data.storyPoints,
        linkedIssueIds: [],
        attachmentCount: 0,
        commentCount: 0,
        rank: issues.length,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        fixVersions: data.fixVersions || [],
        components: data.components || [],
      }
      set(state => ({
        issues: [...state.issues, newIssue],
        isCreateIssueModalOpen: false,
      }))

      get().addActivitySignal({
        userId: get().currentUserId,
        issueKey: newIssue.key,
        type: 'creation',
        newValue: newIssue.title
      })

      return newIssue
    },

    updateIssue: (issueId: string, data: Partial<Issue>) => {
      set(state => ({
        issues: state.issues.map(i =>
          i.id === issueId
            ? { ...i, ...data, updatedAt: new Date().toISOString() }
            : i
        )
      }))
    },

    deleteIssue: (issueId: string) => {
      set(state => ({
        issues: state.issues.filter(i => i.id !== issueId),
        selectedIssueId: state.selectedIssueId === issueId ? null : state.selectedIssueId,
        isIssueModalOpen: state.selectedIssueId === issueId ? false : state.isIssueModalOpen,
      }))
    },

    selectIssue: (id: string | null) => {
      set({ selectedIssueId: id, isIssueModalOpen: id !== null })
    },

    openCreateIssue: (status?: IssueStatus) => {
      set({ isCreateIssueModalOpen: true, createIssueDefaultStatus: status ?? null })
    },

    closeCreateIssue: () => {
      set({ isCreateIssueModalOpen: false, createIssueDefaultStatus: null })
    },

    toggleCreateProjectModal: (open?: boolean) => {
      set(state => ({ isCreateProjectModalOpen: open ?? !state.isCreateProjectModalOpen }))
    },

    setBoardFilter: (filter: Partial<IssueFilter>) => {
      set(state => ({ boardFilter: { ...state.boardFilter, ...filter } }))
    },

    setBacklogFilter: (filter: Partial<IssueFilter>) => {
      set(state => ({ backlogFilter: { ...state.backlogFilter, ...filter } }))
    },

    clearBoardFilter: () => set({ boardFilter: DEFAULT_FILTER }),
    clearBacklogFilter: () => set({ backlogFilter: DEFAULT_FILTER }),

    toggleSidebar: () => {
      set(state => ({ isSidebarCollapsed: !state.isSidebarCollapsed }))
    },

    startSprint: (sprintId: string) => {
      const sprint = get().sprints.find(s => s.id === sprintId)
      if (!sprint) return
      const now = new Date()
      const end = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000) // +2 weeks
      set(state => ({
        sprints: state.sprints.map(s =>
          s.id === sprintId
            ? { ...s, status: 'active', startDate: now.toISOString(), endDate: end.toISOString() }
            : s
        ),
        projects: state.projects.map(p =>
          p.id === sprint.projectId ? { ...p, activeSprintId: sprintId } : p
        ),
        activeSprintId: sprintId,
      }))
    },

    completeSprint: (sprintId: string) => {
      set(state => ({
        sprints: state.sprints.map(s =>
          s.id === sprintId ? { ...s, status: 'completed' } : s
        ),
        // Move incomplete issues back to backlog
        issues: state.issues.map(i =>
          i.sprintId === sprintId && i.status !== 'done'
            ? { ...i, sprintId: undefined, updatedAt: new Date().toISOString() }
            : i
        ),
      }))
    },

    createSprint: (projectId: string) => {
      const projectSprints = get().sprints.filter(s => s.projectId === projectId)
      const newSprint: Sprint = {
        id: `sp${Date.now()}`,
        projectId,
        name: `Sprint ${projectSprints.length + 1}`,
        status: 'future',
        issueIds: [],
        createdAt: new Date().toISOString(),
      }
      set(state => ({ sprints: [...state.sprints, newSprint] }))
    },

    markNotificationsRead: () => set({ notificationCount: 0 }),

    toggleAutomationRule: (ruleId: string) => {
      set(state => ({
        automationRules: state.automationRules.map(r =>
          r.id === ruleId ? { ...r, isEnabled: !r.isEnabled } : r
        )
      }))
    },

    addActivitySignal: (signal: Omit<ActivitySignal, 'id' | 'timestamp'>) => {
      const newSignal: ActivitySignal = {
        ...signal,
        id: `as${Date.now()}`,
        timestamp: new Date().toISOString()
      }
      set(state => ({
        activitySignals: [newSignal, ...state.activitySignals].slice(0, 50)
      }))
    }
  }))
)

// ─── Filter helper ────────────────────────────────────────────────────────────

function applyFilter(issues: Issue[], filter: IssueFilter): Issue[] {
  return issues.filter(issue => {
    if (filter.searchText) {
      const q = filter.searchText.toLowerCase()
      if (!issue.title.toLowerCase().includes(q) && !issue.key.toLowerCase().includes(q)) {
        return false
      }
    }
    if (filter.assigneeIds.length > 0) {
      if (!issue.assignee || !filter.assigneeIds.includes(issue.assignee.id)) return false
    }
    if (filter.onlyUnassigned && issue.assignee) return false
    if (filter.types.length > 0 && !filter.types.includes(issue.type)) return false
    if (filter.priorities.length > 0 && !filter.priorities.includes(issue.priority)) return false
    if (filter.epicIds.length > 0) {
      if (!issue.epicId || !filter.epicIds.includes(issue.epicId)) return false
    }
    if (filter.labels.length > 0) {
      if (!issue.labels.some(l => filter.labels.includes(l))) return false
    }
    return true
  })
}
