import React from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface FiltersBarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  companyFilter: string;
  setCompanyFilter: (val: string) => void;
  skillFilter: string;
  setSkillFilter: (val: string) => void;
  difficultyFilter: string;
  setDifficultyFilter: (val: string) => void;
  companies: string[];
  skills: string[];
}

export function FiltersBar({
  searchQuery,
  setSearchQuery,
  companyFilter,
  setCompanyFilter,
  skillFilter,
  setSkillFilter,
  difficultyFilter,
  setDifficultyFilter,
  companies,
  skills,
}: FiltersBarProps) {
  const handleClear = () => {
    setSearchQuery('');
    setCompanyFilter('');
    setSkillFilter('');
    setDifficultyFilter('');
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 w-4 h-4" />
        <Input
          placeholder="Search by task title or company..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 h-11 rounded-xl bg-surface-sunken border-border"
        />
      </div>
      
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
          className="h-11 px-3 rounded-xl border border-border bg-surface-sunken text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none min-w-[140px]"
        >
          <option value="">🏢 All Companies</option>
          {companies.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          value={skillFilter}
          onChange={(e) => setSkillFilter(e.target.value)}
          className="h-11 px-3 rounded-xl border border-border bg-surface-sunken text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none min-w-[120px]"
        >
          <option value="">⚙️ All Skills</option>
          {skills.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="h-11 px-3 rounded-xl border border-border bg-surface-sunken text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none min-w-[120px]"
        >
          <option value="">📊 All Levels</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <Button
          variant="ghost"
          onClick={handleClear}
          className="h-11 px-3 text-red-500 hover:text-red-600 hover:bg-red-500/10 rounded-xl font-medium"
        >
          <X className="w-4 h-4 mr-1" /> Clear
        </Button>
      </div>
    </div>
  );
}
