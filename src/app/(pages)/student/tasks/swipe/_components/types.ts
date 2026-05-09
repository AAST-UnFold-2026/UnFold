export interface RawSwipeTask {
  _id: string;
  title: string;
  careerField?: string;
  storyPoints?: number;
  deadline?: string;
  description?: string;
  tags?: string[];
  applicantsCount?: number;
  location?: string;
  createdAt?: string;
  companyName?: string;
  companyId?: {
    _id: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
  };
  customFields?: Array<{
    label: string;
    fieldType: "text" | "textarea" | "link" | "file";
    required: boolean;
  }>;
}

export interface SwipeTask {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  accentColor: string;
  location: string;
  category: string;
  level: "Easy" | "Medium" | "Hard";
  postedTime: string;
  description: string;
  skills: string[];
  applicants: number;
  deadline: string;
  logoUrl?: string;
  customFields: RawSwipeTask["customFields"];
}
