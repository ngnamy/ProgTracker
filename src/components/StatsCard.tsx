import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'orange' | 'purple';
  subtitle?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  subtitle 
}) => {
  const { theme } = useTheme();
  
  const colorClasses = {
    blue: theme === 'dark' 
      ? 'bg-blue-900/30 text-blue-400 border-blue-800/50' 
      : 'bg-blue-50 text-blue-600 border-blue-200',
    green: theme === 'dark' 
      ? 'bg-green-900/30 text-green-400 border-green-800/50' 
      : 'bg-green-50 text-green-600 border-green-200',
    orange: theme === 'dark' 
      ? 'bg-orange-900/30 text-orange-400 border-orange-800/50' 
      : 'bg-orange-50 text-orange-600 border-orange-200',
    purple: theme === 'dark' 
      ? 'bg-purple-900/30 text-purple-400 border-purple-800/50' 
      : 'bg-purple-50 text-purple-600 border-purple-200',
  };

  return (
    <div className="relative backdrop-blur-xl rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
         style={{
           background: theme === 'dark' 
             ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.7) 100%)'
             : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
           backdropFilter: 'blur(20px)',
           WebkitBackdropFilter: 'blur(20px)',
           border: theme === 'dark' 
             ? '1px solid rgba(255, 255, 255, 0.1)'
             : '1px solid rgba(255, 255, 255, 0.2)',
           boxShadow: theme === 'dark'
             ? '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
             : '0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.5)'
         }}>
      {/* Effet de reflet en haut */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent to-transparent ${
        theme === 'dark' ? 'via-white/20' : 'via-white/60'
      }`}></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-theme-secondary mb-1">{title}</p>
            <p className="text-2xl font-bold text-theme-primary">{value}</p>
            {subtitle && (
              <p className="text-xs text-theme-tertiary mt-1">{subtitle}</p>
            )}
          </div>
          <div className={`w-12 h-12 rounded-lg border flex items-center justify-center backdrop-blur-sm ${colorClasses[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
};