import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { 
  User, Issue, Sprint, Project, Epic, IssueFilter, IssueStatus, BoardColumn,
  Repository, PullRequest, Commit, Version, Component,
  AutomationRule, TimelineMark, ActivitySignal, VelocityStats, SprintChartData, SprintChartDataPoint
} from '@/types'
import {
  PROJECTS, SPRINTS, ALL_ISSUES, EPICS, USERS, NOTIFICATIONS,
  REPOSITORIES, PULL_REQUESTS, COMMITS, VERSIONS, COMPONENTS,
  AUTOMATION_RULES, TIMELINE_MARKS, ACTIVITY_SIGNALS
} from '@/lib/mock-data'
import { getTokenCookie } from '@/lib/cookie-token'
import { apiReviewTaskSubmission } from '@/services/agile.services'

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

type AgileTab = 'summary' | 'board' | 'backlog' | 'code' | 'reports' | 'issues' | 'timeline' | 'automation' | 'settings' | 'overview' | 'team' | 'standups' | 'okrs';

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
  isCreateUserStoryModalOpen: boolean
  createUserStoryDefaultSprintId: string | null
  isCreateSprintModalOpen: boolean
  isCreateEpicModalOpen: boolean
  createIssueDefaultStatus: IssueStatus | null
  boardFilter: IssueFilter
  backlogFilter: IssueFilter
  boardColumns: BoardColumn[]
  isSidebarCollapsed: boolean
  notificationCount: number
  orchestrationMode: 'orchestrator' | 'signals'

  // ─ Selectors (derived)
  currentProject: () => Project | undefined
  currentSprints: () => Sprint[]
  projectIssues: (projectId?: string) => Issue[]
  backlogIssues: () => Issue[]
  sprintIssues: (sprintId: string) => Issue[]
  getBoardColumns: () => BoardColumn[]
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
  getVelocityStats: () => VelocityStats | null
  getSprintChartData: (sprintId: string) => SprintChartData | null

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
  setOrchestrationMode: (mode: 'orchestrator' | 'signals') => void
  setBacklogFilter: (filter: Partial<IssueFilter>) => void
  clearBoardFilter: () => void
  clearBacklogFilter: () => void
  toggleSidebar: () => void
  startSprint: (sprintId: string) => void
  completeSprint: (sprintId: string) => void
  createSprint: (projectId: string, options?: { name?: string; goal?: string; durationDays?: number; startDate?: string }) => Sprint
  createEpic: (data: { title: string; color: string; description?: string }) => Epic
  markNotificationsRead: () => void
  reorderIssue: (issueId: string, overId: string) => void
  addBoardColumn: (title: string) => void
  toggleAutomationRule: (ruleId: string) => void
  addActivitySignal: (signal: Omit<ActivitySignal, 'id' | 'timestamp'>) => void
  openCreateUserStory: (sprintId?: string) => void
  closeCreateUserStory: () => void
  openCreateSprint: () => void
  closeCreateSprint: () => void
  openCreateEpic: () => void
  closeCreateEpic: () => void
  
  // Backend Sync
  hydrateFromBackend: () => Promise<void>
  fetchProjectData: (projectId: string) => Promise<void>
  reviewIssueSubmission: (issueId: string, data: { feedback?: string; approved: boolean }) => Promise<void>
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
    isCreateUserStoryModalOpen: false,
    createUserStoryDefaultSprintId: null,
    isCreateSprintModalOpen: false,
    isCreateEpicModalOpen: false,
    createIssueDefaultStatus: null,
    boardFilter: DEFAULT_FILTER,
    backlogFilter: DEFAULT_FILTER,
    boardColumns: BOARD_COLUMNS,
    isSidebarCollapsed: false,
    notificationCount: NOTIFICATIONS.filter(n => !n.isRead).length,
    orchestrationMode: 'orchestrator',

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

    getBoardColumns: () => {
      const { issues, currentProjectId, boardColumns: columns } = get()
      const activeSprint = get().sprints.find(
        s => s.projectId === currentProjectId && s.status === 'active'
      )
      const sprintIssues = activeSprint
        ? issues.filter(i => i.sprintId === activeSprint.id && i.type !== 'subtask')
        : []

      return columns.map(col => ({
        ...col,
        issueIds: sprintIssues
          .filter(i => i.status === col.status)
          .sort((a, b) => a.rank - b.rank)
          .map(i => i.id),
      }))
    },

    filteredBoardIssues: () => {
      const { issues, currentProjectId, boardFilter, boardColumns: columns } = get()
      const activeSprint = get().sprints.find(
        s => s.projectId === currentProjectId && s.status === 'active'
      )
      const sprintIssues = activeSprint
        ? issues.filter(i => i.sprintId === activeSprint.id && i.type !== 'subtask')
        : []

      const filtered = applyFilter(sprintIssues, boardFilter)

      return columns.map(col => ({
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

    getVelocityStats: () => {
      const { sprints, issues, currentProjectId } = get()
      const completed = sprints
        .filter(s => s.projectId === currentProjectId && s.status === 'completed')
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      if (completed.length < 3) return null
      const data = completed.map(s => {
        const sp = issues
          .filter(i => i.sprintId === s.id && i.status === 'done')
          .reduce((sum, i) => sum + (i.storyPoints ?? 0), 0)
        const planned = issues
          .filter(i => i.sprintId === s.id)
          .reduce((sum, i) => sum + (i.storyPoints ?? 0), 0)
        return { name: s.name, completed: sp, planned }
      })
      const vals = data.map(d => d.completed)
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length
      const variance = vals.reduce((acc, v) => acc + Math.pow(v - avg, 2), 0) / vals.length
      const std = Math.sqrt(variance)
      const isStabilised = avg > 0 && (std / avg) < 0.2
      const last3 = vals.slice(-3)
      const trend: 'up' | 'down' | 'stable' =
        last3[2] > last3[0] + 2 ? 'up' : last3[2] < last3[0] - 2 ? 'down' : 'stable'
      return {
        sprints: data,
        average: Math.round(avg),
        isStabilised,
        stdDeviation: Math.round(std * 10) / 10,
        recommendedRange: [Math.max(0, Math.round(avg - std)), Math.round(avg + std)] as [number, number],
        trend,
      }
    },

    getSprintChartData: (sprintId: string) => {
      const { sprints, issues } = get()
      const sprint = sprints.find(s => s.id === sprintId)
      if (!sprint) return null

      const sprintIssues = issues.filter(i => i.sprintId === sprintId && i.type !== 'subtask')
      const totalPlannedSP = sprintIssues.reduce((sum, i) => sum + (i.storyPoints ?? 0), 0)
      const totalCompletedSP = sprintIssues
        .filter(i => i.status === 'done')
        .reduce((sum, i) => sum + (i.storyPoints ?? 0), 0)

      const duration = sprint.durationDays ?? 14
      const start = sprint.startDate ? new Date(sprint.startDate) : new Date()
      
      const today = new Date()
      // Calculate elapsed days safely (min 0, max duration)
      const diffTime = today.getTime() - start.getTime()
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
      const daysElapsed = Math.max(0, Math.min(diffDays, duration))

      const completionPercentage = totalPlannedSP > 0 ? (totalCompletedSP / totalPlannedSP) * 100 : 0

      // Generate daily data points to simulate a realistic burndown/burnup curve
      const dataPoints: SprintChartDataPoint[] = []
      
      // We'll create a simulated curve that ends at totalCompletedSP at current daysElapsed
      // and flatlines for future days.
      let currentCompleted = 0
      const averageDailyVelocity = daysElapsed > 0 ? totalCompletedSP / daysElapsed : 0

      for (let day = 0; day <= duration; day++) {
        const currentDate = new Date(start)
        currentDate.setDate(start.getDate() + day)
        // Normalize currentDate to end of day for comparison
        currentDate.setHours(23, 59, 59, 999)
        
        const idealRemaining = Math.max(0, totalPlannedSP - (totalPlannedSP / duration) * day)
        
        const isFuture = day > daysElapsed
        
        // Dynamically calculate actual completed points up to this day based on issue `updatedAt`
        let completedUpToDay = 0
        sprintIssues.forEach(issue => {
          if (issue.status === 'done') {
            const completedDate = issue.updatedAt ? new Date(issue.updatedAt) : new Date(issue.createdAt)
            if (completedDate.getTime() <= currentDate.getTime()) {
              completedUpToDay += (issue.storyPoints ?? 0)
            }
          }
        })

        // Ensure current day perfectly matches totals if the exact timestamp is weirdly skewed
        if (day === daysElapsed) {
          completedUpToDay = totalCompletedSP;
        }

        dataPoints.push({
          day,
          date: currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          idealRemaining: Math.round(idealRemaining),
          actualRemaining: isFuture ? 0 : Math.max(0, totalPlannedSP - completedUpToDay),
          totalScope: totalPlannedSP,
          completedSP: isFuture ? 0 : completedUpToDay,
          isFuture
        })
      }

      return {
        sprintId,
        totalPlannedSP,
        totalCompletedSP,
        daysTotal: duration,
        daysElapsed,
        completionPercentage,
        dataPoints
      }
    },

    // ─ Actions ─────────────────────────────────────────────────────────────

    hydrateFromBackend: async () => {
      try {
        const token = getTokenCookie()
        const headers = { 'Authorization': `Bearer ${token}` }
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'
        
        // 1. Fetch All Projects the user has access to
        const projRes = await fetch(`${baseUrl}/agile/projects`, { headers })
        const backendProjects = await projRes.json()
        if (!backendProjects || !Array.isArray(backendProjects)) return;

        // Collect all unique team members from project assignees
        const allAssignees: User[] = []
        const seenIds = new Set<string>()

        const mappedProjects: Project[] = backendProjects.map((p: any) => ({
          id: p._id,
          name: p.name,
          key: p.key,
          type: 'scrum',
          lead: p.lead,
          members: (p.assignees || []).map((a: any) => {
            const user: User = {
              id: a._id,
              name: `${a.firstName} ${a.lastName}`,
              email: a.email || '',
              role: a.role || 'member',
              avatarUrl: a.avatarUrl || a.profileImage || `https://ui-avatars.com/api/?name=${a.firstName}+${a.lastName}&background=random`
            }
            if (!seenIds.has(a._id)) {
              seenIds.add(a._id)
              allAssignees.push(user)
            }
            return user
          }),
          issueCount: 0,
          createdAt: p.createdAt,
          updatedAt: p.updatedAt,
          avatarColor: p.avatarColor || '#'+(Math.random()*0xFFFFFF<<0).toString(16)
        }))

        if (mappedProjects.length === 0) return;

        // Update projects list AND users list with real team members
        set({ 
          projects: [...mappedProjects, ...PROJECTS.filter(p => !mappedProjects.find(mp => mp.id === p.id))],
          users: allAssignees.length > 0 ? allAssignees : get().users,
        })

        // 2. Fetch Data for the first project automatically on first load
        await get().fetchProjectData(mappedProjects[0].id);
        
        // Auto-select first project
        set({ currentProjectId: mappedProjects[0].id });
        
      } catch (e) {
        console.error("Failed to hydrate agile store from backend", e)
      }
    },

    fetchProjectData: async (projectId: string) => {
      try {
        const token = getTokenCookie()
        const headers = { 'Authorization': `Bearer ${token}` }
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'

        // Fetch Tasks, Sprints, and Epics for THIS specific project
        const [tasksRes, sprintsRes, epicsRes] = await Promise.all([
          fetch(`${baseUrl}/agile/projects/${projectId}/tasks`, { headers }),
          fetch(`${baseUrl}/agile/projects/${projectId}/sprints`, { headers }),
          fetch(`${baseUrl}/agile/projects/${projectId}/epics`, { headers })
        ]);

        const [backendTasks, backendSprints, backendEpics] = await Promise.all([
          tasksRes.json(),
          sprintsRes.json(),
          epicsRes.json()
        ]);

        const tasksList = Array.isArray(backendTasks) ? backendTasks : (backendTasks?.tasks || []);
        const mappedTasks: Issue[] = tasksList.map((t: any) => ({
          id: t._id,
          key: t.key,
          projectId: t.projectId,
          title: t.title,
          description: t.description || '',
          type: t.type || 'task',
          status: t.status,
          priority: t.priority,
          assignee: t.assignee ? {
            id: t.assignee._id,
            name: `${t.assignee.firstName} ${t.assignee.lastName}`,
            email: t.assignee.email || '',
            avatarUrl: t.assignee.avatarUrl || t.assignee.profileImage || `https://ui-avatars.com/api/?name=${t.assignee.firstName}+${t.assignee.lastName}&background=random`
          } : undefined,
          reporter: USERS[0],
          sprintId: t.sprintId,
          subtaskIds: [],
          labels: t.tags || [],
          storyPoints: t.storyPoints || 0,
          linkedIssueIds: [],
          attachmentCount: 0,
          commentCount: t.comments?.length || 0,
          rank: 0,
          createdAt: t.createdAt,
          updatedAt: t.updatedAt,
          fixVersions: [],
          components: []
        }));

        const mappedSprints: Sprint[] = (backendSprints || []).map((s: any) => ({
          id: s._id,
          projectId: s.projectId,
          name: s.name,
          goal: s.goal || '',
          status: s.status,
          issueIds: [],
          createdAt: s.createdAt,
          durationDays: s.durationDays || 14,
          startDate: s.startDate,
          endDate: s.endDate
        }));

        const mappedEpics: Epic[] = (backendEpics || []).map((e: any) => ({
          id: e._id,
          projectId: e.projectId,
          key: e.key || 'EPIC',
          title: e.name,
          color: e.color || '#0052CC',
          description: e.description,
          progress: 0,
          status: e.status || 'todo'
        }));

        // Collect unique assignees from tasks and merge into users list
        const assigneeMap = new Map<string, User>(get().users.map(u => [u.id, u]))
        tasksList.forEach((t: any) => {
          if (t.assignee && t.assignee._id && !assigneeMap.has(t.assignee._id)) {
            assigneeMap.set(t.assignee._id, {
              id: t.assignee._id,
              name: `${t.assignee.firstName} ${t.assignee.lastName}`,
              email: t.assignee.email || '',
              role: t.assignee.role || 'member',
              avatarUrl: t.assignee.avatarUrl || t.assignee.profileImage || ''
            })
          }
        })

        // Also pull assignees from the project itself
        const projectRes = await fetch(`${baseUrl}/agile/projects/${projectId}`, { headers })
        if (projectRes.ok) {
          const projectData = await projectRes.json()
          ;(projectData.assignees || []).forEach((a: any) => {
            if (a._id && !assigneeMap.has(a._id)) {
              assigneeMap.set(a._id, {
                id: a._id,
                name: `${a.firstName} ${a.lastName}`,
                email: a.email || '',
                role: a.role || 'member',
                avatarUrl: a.avatarUrl || a.profileImage || ''
              })
            }
          })
        }

        set(state => ({
          issues: [...mappedTasks, ...state.issues.filter(i => !mappedTasks.find(mt => mt.id === i.id))],
          sprints: [...mappedSprints, ...state.sprints.filter(s => !mappedSprints.find(ms => ms.id === s.id))],
          epics: [...mappedEpics, ...state.epics.filter(e => !mappedEpics.find(me => me.id === e.id))],
          users: Array.from(assigneeMap.values()),
        }));

      } catch (e) {
        console.error(`Failed to fetch data for project ${projectId}`, e);
      }
    },

    reviewIssueSubmission: async (issueId, data) => {
      try {
        await apiReviewTaskSubmission(issueId, data)
        set(state => {
          const issues = state.issues.map(i => {
            if (i.id === issueId) {
              const updatedIssue = { ...i, updatedAt: new Date().toISOString() }
              if (data.approved) {
                updatedIssue.status = 'done'
                updatedIssue.submissionData = {
                  ...updatedIssue.submissionData,
                  status: 'approved',
                  reviewFeedback: data.feedback
                }
              } else {
                updatedIssue.status = 'in_progress'
                updatedIssue.submissionData = {
                  ...updatedIssue.submissionData,
                  status: 'rejected',
                  reviewFeedback: data.feedback
                }
              }
              return updatedIssue
            }
            return i
          })
          return { issues }
        })
      } catch (error) {
        console.error("Failed to review submission:", error)
        throw error
      }
    },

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

      // Fetch fresh data for the selected project from the backend
      get().fetchProjectData(id);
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

      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/tasks/${issueId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ status })
        })
      } catch (e) {}
    },

    moveIssueToSprint: (issueId: string, sprintId: string | null) => {
      set(state => ({
        issues: state.issues.map(i =>
          i.id === issueId
            ? { ...i, sprintId: sprintId ?? undefined, updatedAt: new Date().toISOString() }
            : i
        )
      }))

      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/tasks/${issueId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ sprintId })
        })
      } catch(e) {}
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

      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/tasks/${issueId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ sprintId }) // Backlog reorder often changes sprint. (Rank sync omitted to save DB load).
        })
      } catch(e) {}
    },

    createProject: (data: { name: string, key: string, type: 'scrum' | 'kanban' }) => {
      // Create locally first for optimistic UI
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
        currentProjectId: newProject.id, // Switch to new project automatically
        isCreateProjectModalOpen: false 
      }))

      // Persist to backend
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/projects`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ name: data.name, key: data.key })
        }).then(res => res.json()).then(backendProj => {
          // Update the local ID to match the real DB ID!
          set(state => ({
            projects: state.projects.map(p => p.id === newProject.id ? { ...p, id: backendProj._id } : p),
            currentProjectId: state.currentProjectId === newProject.id ? backendProj._id : state.currentProjectId
          }))
        })
      } catch(e) {}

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

      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/projects/${newIssue.projectId}/tasks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({
            title: newIssue.title,
            description: newIssue.description,
            type: newIssue.type,
            status: newIssue.status,
            priority: newIssue.priority,
            assignee: newIssue.assignee?.id,
            sprintId: newIssue.sprintId,
            epicId: newIssue.epicId,
            storyPoints: newIssue.storyPoints,
            tags: newIssue.labels
          })
        }).then(res => res.json()).then(backendTask => {
          set(state => ({
            issues: state.issues.map(i => i.id === newIssue.id ? { ...i, id: backendTask._id, key: backendTask.key } : i)
          }))
        })
      } catch(e) {}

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

      // Backend Sync
      try {
        const token = getTokenCookie()
        
        // Map frontend fields to backend schema
        const backendData: any = { ...data }
        if (data.assignee !== undefined) backendData.assignee = data.assignee ? data.assignee.id : null;
        if (data.labels) backendData.tags = data.labels;

        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/tasks/${issueId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify(backendData)
        })
      } catch(e) {}
    },

    deleteIssue: (issueId: string) => {
      set(state => ({
        issues: state.issues.filter(i => i.id !== issueId),
        selectedIssueId: state.selectedIssueId === issueId ? null : state.selectedIssueId,
        isIssueModalOpen: state.selectedIssueId === issueId ? false : state.isIssueModalOpen,
      }))

      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/tasks/${issueId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        })
      } catch(e) {}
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

    setOrchestrationMode: (mode: 'orchestrator' | 'signals') => {
      set({ orchestrationMode: mode })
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

      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/sprints/${sprintId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ status: 'active', startDate: now.toISOString(), endDate: end.toISOString() })
        })
      } catch(e) {}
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

      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/sprints/${sprintId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ status: 'completed' })
        })

        // (We would also need to bulk update tasks pushed back to backlog, but to avoid spamming the DB we rely on the next refresh or future bulk endpoints)
      } catch(e) {}
    },

    createSprint: (projectId: string, options?) => {
      const projectSprints = get().sprints.filter(s => s.projectId === projectId)
      const duration = options?.durationDays ?? 14
      const startDate = options?.startDate ? new Date(options.startDate) : undefined
      const endDate = startDate
        ? new Date(startDate.getTime() + duration * 24 * 60 * 60 * 1000)
        : undefined
      const newSprint: Sprint = {
        id: `sp${Date.now()}`,
        projectId,
        name: options?.name ?? `Sprint ${projectSprints.length + 1}`,
        goal: options?.goal,
        status: 'future',
        issueIds: [],
        createdAt: new Date().toISOString(),
        durationDays: duration,
        startDate: startDate?.toISOString(),
        endDate: endDate?.toISOString(),
      }
      set(state => ({ sprints: [...state.sprints, newSprint], isCreateSprintModalOpen: false }))
      
      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/projects/${projectId}/sprints`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({
            name: newSprint.name,
            goal: newSprint.goal,
            startDate: newSprint.startDate,
            endDate: newSprint.endDate
          })
        }).then(res => res.json()).then(backendSprint => {
          set(state => ({
            sprints: state.sprints.map(s => s.id === newSprint.id ? { ...s, id: backendSprint._id } : s)
          }))
        })
      } catch(e) {}

      return newSprint
    },

    createEpic: (data: { title: string; color: string; description?: string }) => {
      const { epics, currentProjectId, projects } = get()
      const project = projects.find(p => p.id === currentProjectId)
      const epicCount = epics.filter(e => e.projectId === currentProjectId).length + 1
      const newEpic: Epic = {
        id: `ep${Date.now()}`,
        projectId: currentProjectId,
        key: `${project?.key ?? 'EPIC'}-E${epicCount}`,
        title: data.title,
        color: data.color,
        description: data.description,
        progress: 0,
        status: 'todo',
      }
      set(state => ({ epics: [...state.epics, newEpic], isCreateEpicModalOpen: false }))
      
      // Backend Sync
      try {
        const token = getTokenCookie()
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/projects/${currentProjectId}/epics`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({
            name: newEpic.title,
            description: newEpic.description,
            color: newEpic.color
          })
        }).then(res => res.json()).then(backendEpic => {
          set(state => ({
            epics: state.epics.map(e => e.id === newEpic.id ? { ...e, id: backendEpic._id } : e)
          }))
        })
      } catch(e) {}

      return newEpic
    },

    markNotificationsRead: () => set({ notificationCount: 0 }),

    reorderIssue: (issueId: string, overId: string) => {
      const { issues, boardColumns } = get()
      const activeIssue = issues.find(i => i.id === issueId)
      if (!activeIssue) return

      // Drop on column?
      const columns = boardColumns
      const overColumn = columns.find(c => c.id === overId)
      
      if (overColumn) {
        if (activeIssue.status !== overColumn.status) {
          get().updateIssueStatus(issueId, overColumn.status)
        }
        return
      }

      // Drop on another issue?
      const overIssue = issues.find(i => i.id === overId)
      if (overIssue) {
        const oldStatus = activeIssue.status
        const newStatus = overIssue.status
        
        set(state => {
          const newIssues = [...state.issues]
          const activeIndex = newIssues.findIndex(i => i.id === issueId)
          const overIndex = newIssues.findIndex(i => i.id === overId)
          
          const [removed] = newIssues.splice(activeIndex, 1)
          newIssues.splice(overIndex, 0, { ...removed, status: newStatus, updatedAt: new Date().toISOString() })
          
          // Re-calculate ranks for all issues in this project to avoid duplicates
          return {
            issues: newIssues.map((issue, idx) => 
              issue.projectId === activeIssue.projectId ? { ...issue, rank: idx } : issue
            )
          }
        })

        if (oldStatus !== newStatus) {
           get().addActivitySignal({
            userId: get().currentUserId,
            issueKey: activeIssue.key,
            type: 'status_change',
            oldValue: oldStatus,
            newValue: newStatus
          })

          // Backend Sync
          try {
            const token = getTokenCookie()
            fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api'}/agile/tasks/${issueId}`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
              body: JSON.stringify({ status: newStatus })
            })
          } catch(e) {}
        }
      }
    },

    addBoardColumn: (title: string) => {
      const status = title.toLowerCase().replace(/\s+/g, '_')
      const newColumn: BoardColumn = {
        id: `col-${Date.now()}`,
        title,
        status,
        color: '#DFE1E6',
        issueIds: []
      }
      set(state => ({ boardColumns: [...state.boardColumns, newColumn] }))
    },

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
    },

    openCreateUserStory: (sprintId?: string) => {
      set({ isCreateUserStoryModalOpen: true, createUserStoryDefaultSprintId: sprintId ?? null })
    },
    closeCreateUserStory: () => set({ isCreateUserStoryModalOpen: false, createUserStoryDefaultSprintId: null }),
    openCreateSprint: () => set({ isCreateSprintModalOpen: true }),
    closeCreateSprint: () => set({ isCreateSprintModalOpen: false }),
    openCreateEpic: () => set({ isCreateEpicModalOpen: true }),
    closeCreateEpic: () => set({ isCreateEpicModalOpen: false }),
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
    if (filter.moscowPriorities && filter.moscowPriorities.length > 0) {
      if (!issue.moscowPriority || !filter.moscowPriorities.includes(issue.moscowPriority)) return false
    }
    return true
  })
}
