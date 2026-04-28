import React from 'react';
import { cn } from '@/lib/utils';
import { TaskStatus } from './types';

interface TabsProps {
  activeTab: TaskStatus;
  setActiveTab: (tab: TaskStatus) => void;
  counts: Record<TaskStatus, number>;
}

const TABS: { id: TaskStatus; label: string; colorClass: string; dotClass: string }[] = [
  { id: 'Pending', label: 'Pending', colorClass: 'bg-yellow-500/10 text-yellow-600', dotClass: 'bg-yellow-500' },
  { id: 'Active', label: 'Active', colorClass: 'bg-green-500/10 text-green-600', dotClass: 'bg-green-500' },
  { id: 'Completed', label: 'Completed', colorClass: 'bg-blue-500/10 text-blue-600', dotClass: 'bg-blue-500' },
  { id: 'Rejected', label: 'Rejected', colorClass: 'bg-red-500/10 text-red-600', dotClass: 'bg-red-500' },
];

export function Tabs({ activeTab, setActiveTab, counts }: TabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-6 p-1 bg-surface-sunken rounded-2xl w-fit">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200",
              isActive 
                ? "bg-primary text-primary-foreground shadow-md" 
                : "text-muted-foreground hover:bg-background/50 hover:text-foreground"
            )}
          >
            <span className={cn(
              "w-2 h-2 rounded-full",
              isActive ? "bg-primary-foreground" : tab.dotClass
            )} />
            {tab.label}
            <span className={cn(
              "px-2 py-0.5 rounded-full text-[10px] ml-1 transition-colors",
              isActive 
                ? "bg-primary-foreground/20 text-primary-foreground" 
                : "bg-background shadow-sm text-muted-foreground"
            )}>
              {counts[tab.id] || 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
