import React from 'react';
import { ProgressStats } from '../types';
import { StatsCard } from './StatsCard';
import { Code, Clock, Target, TrendingUp, Award, BookOpen } from 'lucide-react';

interface DashboardProps {
  stats: ProgressStats;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
      <StatsCard
        title="Langages étudiés"
        value={stats.totalLanguages}
        icon={Code}
        color="blue"
      />
      <StatsCard
        title="Heures totales"
        value={`${stats.totalHours}h`}
        icon={Clock}
        color="green"
      />
      <StatsCard
        title="Projets réalisés"
        value={stats.totalProjects}
        icon={Target}
        color="orange"
      />
      <StatsCard
        title="Progression moyenne"
        value={`${stats.averageProgress}%`}
        icon={TrendingUp}
        color="purple"
      />
      <StatsCard
        title="Niveau Expert"
        value={stats.expertLanguages}
        icon={Award}
        color="green"
        subtitle="langages maîtrisés"
      />
      <StatsCard
        title="Modules terminés"
        value={`${stats.completedModules}/${stats.totalModules}`}
        icon={BookOpen}
        color="blue"
        subtitle="modules d'apprentissage"
      />
    </div>
  );
};