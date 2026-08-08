export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription?: string;
  image: string;
  tags: string[];
  actionLabel: string;
  actionType: 'case-study' | 'live-demo' | 'music-player';
  metrics?: { label: string; value: string }[];
  features?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'infrastructure';
  level: number; // 1-100
  experience: string;
  isPrimary?: boolean;
}

export interface ExperienceItem {
  title: string;
  period: string;
  type: 'support' | 'dev';
  description: string;
  highlights: string[];
  badgeColor: 'primary' | 'secondary';
}

export type ModalType = 'none' | 'resume' | 'case-study' | 'notes-demo' | 'music-player';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info';
  title: string;
  message: string;
}
