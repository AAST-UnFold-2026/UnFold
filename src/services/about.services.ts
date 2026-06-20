const API_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api';

export interface TeamMember {
  name: string;
  role: string;
  profession: string;
  initials: string;
  colorClass: string;
  skills: string[];
}

export interface TimelineEvent {
  commitHash: string;
  title: string;
  description: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface AboutStats {
  foundersCount: number;
  engineersCount: number;
  missionStatus: string;
  innovationLevel: string;
}

export interface AboutData {
  mission: string;
  futureVision: string;
  engineers: TeamMember[];
  timeline: TimelineEvent[];
  values: CoreValue[];
  stats: AboutStats;
}

export async function fetchAboutData(): Promise<AboutData | null> {
  try {
    const res = await fetch(`${API_URL}/about`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    if (!res.ok) {
      console.error('Failed to fetch about data');
      return null;
    }

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error('Error fetching about data:', error);
    return null;
  }
}
