export type TaskStatus = 'Pending' | 'Active' | 'Completed' | 'Rejected';

export interface Task {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  companyColor: string;
  skills: string[];
  status: TaskStatus;
  difficulty: 'Low' | 'Medium' | 'High';
  deadline: string;
  applicants: number;
  description: string;
}
