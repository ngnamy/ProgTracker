import { Language, ProgressStats } from '../types';

export const calculateStats = (languages: Language[]): ProgressStats => {
  const totalLanguages = languages.length;
  const totalHours = languages.reduce((sum, lang) => sum + lang.hoursLearned, 0);
  const totalProjects = languages.reduce((sum, lang) => sum + lang.projectsCompleted, 0);
  const averageProgress = totalLanguages > 0 
    ? Math.round(languages.reduce((sum, lang) => sum + lang.progress, 0) / totalLanguages)
    : 0;
  const expertLanguages = languages.filter(lang => lang.level === 'Expert').length;
  const completedModules = languages.reduce((sum, lang) => 
    sum + (lang.modules?.filter(m => m.completed).length || 0), 0
  );
  const totalModules = languages.reduce((sum, lang) => 
    sum + (lang.modules?.length || 0), 0
  );

  return {
    totalLanguages,
    totalHours,
    totalProjects,
    averageProgress,
    expertLanguages,
    completedModules,
    totalModules
  };
};

export const getRandomColor = (): string => {
  const colors = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
    '#8B5CF6', '#06B6D4', '#F97316', '#84CC16'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};