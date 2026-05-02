import React from 'react';
import { TaskManagementPage } from '@/components/admin/tasks/TaskManagementPage';

export const metadata = {
  title: 'Task Management | Admin Dashboard',
  description: 'Review, approve and manage tasks posted by companies',
};

export default function AdminTasksRoute() {
  return <TaskManagementPage />;
}
