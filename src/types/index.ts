export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  estimatedHours: number;
  completed: boolean;
  completedAt?: string;
  progress: number; // 0-100
  resources: Resource[];
  projects: Project[];
}

export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'exercise' | 'project';
  url?: string;
  completed: boolean;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  estimatedHours: number;
  technologies: string[];
  requirements: string[];
  completed: boolean;
  completedAt?: string;
  githubUrl?: string;
  liveUrl?: string;
  notes?: string;
}

export interface Language {
  id: string;
  name: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé' | 'Expert';
  progress: number; // 0-100
  hoursLearned: number;
  projectsCompleted: number;
  notes: string;
  goals: string;
  startDate: string;
  lastUpdated: string;
  color: string;
  modules: Module[];
}

export interface ProgressStats {
  totalLanguages: number;
  totalHours: number;
  totalProjects: number;
  averageProgress: number;
  expertLanguages: number;
  completedModules: number;
  totalModules: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}