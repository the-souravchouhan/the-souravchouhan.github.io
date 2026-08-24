export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  highlights?: string[];
}

export const experience: ExperienceItem[] = [];