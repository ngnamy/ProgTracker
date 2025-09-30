import { Language } from '../types';
import { getDefaultModules } from './moduleTemplates';

export const sampleLanguages: Language[] = [
  {
    id: '1',
    name: 'JavaScript',
    level: 'Avancé',
    progress: 85,
    hoursLearned: 120,
    projectsCompleted: 8,
    notes: 'Excellente maîtrise des concepts modernes (ES6+, async/await). Besoin d\'approfondir les frameworks.',
    goals: 'Maîtriser React et Node.js pour devenir full-stack',
    startDate: '2023-01-15',
    lastUpdated: '2024-12-15',
    color: '#F59E0B',
    modules: getDefaultModules('JavaScript').map(module => ({
      ...module,
      progress: Math.floor(Math.random() * 100),
      completed: Math.random() > 0.7
    }))
  },
  {
    id: '2',
    name: 'Python',
    level: 'Intermédiaire',
    progress: 65,
    hoursLearned: 80,
    projectsCompleted: 5,
    notes: 'Bonnes bases en syntaxe et structures de données. Travaille actuellement sur Django.',
    goals: 'Apprendre le machine learning avec TensorFlow',
    startDate: '2023-06-01',
    lastUpdated: '2024-12-10',
    color: '#3B82F6',
    modules: getDefaultModules('Python').map(module => ({
      ...module,
      progress: Math.floor(Math.random() * 80),
      completed: Math.random() > 0.8
    }))
  },
  {
    id: '3',
    name: 'TypeScript',
    level: 'Débutant',
    progress: 30,
    hoursLearned: 25,
    projectsCompleted: 2,
    notes: 'Comprend les bases du typage. Besoin de plus de pratique avec les types avancés.',
    goals: 'Migrer mes projets JavaScript vers TypeScript',
    startDate: '2024-10-01',
    lastUpdated: '2024-12-08',
    color: '#10B981',
    modules: getDefaultModules('TypeScript').map(module => ({
      ...module,
      progress: Math.floor(Math.random() * 50),
      completed: false
    }))
  }
];