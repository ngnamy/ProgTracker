import React, { useState } from 'react';
import { Language } from '../types';
import { Edit2, Clock, Target, FileText, Calendar, BookOpen, ChevronRight, Trash2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface LanguageCardProps {
  language: Language;
  onEdit: (language: Language) => void;
  onViewDetails: (language: Language) => void;
  onDelete: (languageId: string) => void;
}

export const LanguageCard: React.FC<LanguageCardProps> = ({ language, onEdit, onViewDetails, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { theme } = useTheme();
  
  const handleToggleExpanded = () => {
    setIsExpanded(prev => !prev);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Débutant': return 'bg-orange-100 text-orange-800';
      case 'Intermédiaire': return 'bg-blue-100 text-blue-800';
      case 'Avancé': return 'bg-purple-100 text-purple-800';
      case 'Expert': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const completedModules = language.modules?.filter(m => m.completed).length || 0;
  const totalModules = language.modules?.length || 0;

  return (
    <div className="relative backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group"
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
      
      <div className="relative p-6 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div 
              className="w-3 h-3 rounded-full shadow-lg border border-white/30" 
              style={{ 
                backgroundColor: language.color,
                boxShadow: `0 0 10px ${language.color}40, inset 0 1px 0 rgba(255,255,255,0.3)`
              }}
            />
            <h3 className="text-lg font-semibold text-theme-primary">{language.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(language.level)}`}>
              {language.level}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onEdit(language)}
              className={`p-2 backdrop-blur-sm rounded-xl transition-all duration-300 hover:scale-110 ${
                theme === 'dark'
                  ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-700/40 border border-slate-600/20 hover:border-blue-500/40'
                  : 'text-gray-500 hover:text-blue-600 hover:bg-white/40 border border-white/20 hover:border-blue-400/40'
              }`}
              title="Modifier le langage"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(language.id)}
              className={`p-2 backdrop-blur-sm rounded-xl transition-all duration-300 hover:scale-110 ${
                theme === 'dark'
                  ? 'text-slate-400 hover:text-red-400 hover:bg-slate-700/40 border border-slate-600/20 hover:border-red-500/40'
                  : 'text-gray-500 hover:text-red-600 hover:bg-white/40 border border-white/20 hover:border-red-400/40'
              }`}
              title="Supprimer le langage"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm text-theme-secondary mb-2">
            <span>Progression</span>
            <span>{language.progress}%</span>
          </div>
          <div className={`w-full backdrop-blur-sm rounded-full h-2 shadow-inner ${
            theme === 'dark' 
              ? 'bg-slate-700/50 border border-slate-600/30' 
              : 'bg-white/30 border border-white/20'
          }`}>
            <div 
              className={`h-2 rounded-full transition-all duration-500 shadow-sm ${getProgressColor(language.progress)}`}
              style={{ 
                width: `${language.progress}%`,
                background: `linear-gradient(90deg, ${language.progress >= 80 ? '#10b981, #34d399' : language.progress >= 60 ? '#3b82f6, #60a5fa' : language.progress >= 40 ? '#f59e0b, #fbbf24' : '#f97316, #fb923c'})`
              }}
            />
          </div>
        </div>

        {totalModules > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm text-theme-secondary mb-2">
              <div className="flex items-center space-x-1">
                <BookOpen className="w-4 h-4" />
                <span>Modules</span>
              </div>
              <span>{completedModules}/{totalModules}</span>
            </div>
            <div className={`w-full backdrop-blur-sm rounded-full h-1.5 shadow-inner ${
              theme === 'dark' 
                ? 'bg-slate-700/50 border border-slate-600/30' 
                : 'bg-white/30 border border-white/20'
            }`}>
              <div 
                className="h-1.5 rounded-full transition-all duration-300 shadow-sm"
                style={{ 
                  width: `${totalModules > 0 ? (completedModules / totalModules) * 100 : 0}%`,
                  background: 'linear-gradient(90deg, #3b82f6, #60a5fa)'
                }}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2 text-sm text-theme-secondary">
            <Clock className="w-4 h-4" />
            <span>{language.hoursLearned}h</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-theme-secondary">
            <Target className="w-4 h-4" />
            <span>{language.projectsCompleted} projets</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={handleToggleExpanded}
            className={`text-sm font-medium transition-all duration-300 px-3 py-1.5 rounded-lg backdrop-blur-sm ${
              theme === 'dark'
                ? 'text-slate-300 hover:text-white hover:bg-slate-700/40 border border-slate-600/20 hover:border-slate-500/40'
                : 'text-gray-700 hover:text-gray-900 hover:bg-white/40 border border-white/20 hover:border-white/40'
            }`}
          >
            {isExpanded ? 'Masquer' : 'Aperçu'}
          </button>
          <button
            onClick={() => onViewDetails(language)}
            className="relative px-4 py-2 rounded-xl font-medium text-sm text-white transition-all duration-300 flex items-center space-x-1 overflow-hidden group/btn hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
            <span className="relative z-10">Voir les détails</span>
            <ChevronRight className="w-4 h-4 relative z-10" />
          </button>
        </div>

        {isExpanded && (
          <div className={`mt-4 pt-4 space-y-3 animate-in slide-in-from-top duration-300 backdrop-blur-sm -mx-6 px-6 pb-2 rounded-b-2xl ${
            theme === 'dark'
              ? 'border-t border-slate-600/30 bg-slate-800/20'
              : 'border-t border-white/30 bg-white/20'
          }`}>
            {language.goals && (
              <div>
                <div className="flex items-center space-x-2 text-sm font-medium text-theme-primary mb-1">
                  <Target className="w-4 h-4" />
                  <span>Objectifs</span>
                </div>
                <p className="text-sm text-theme-secondary ml-6">{language.goals}</p>
              </div>
            )}
            {language.notes && (
              <div>
                <div className="flex items-center space-x-2 text-sm font-medium text-theme-primary mb-1">
                  <FileText className="w-4 h-4" />
                  <span>Notes</span>
                </div>
                <p className="text-sm text-theme-secondary ml-6">{language.notes}</p>
              </div>
            )}
            <div className="flex items-center space-x-2 text-xs text-theme-tertiary">
              <Calendar className="w-3 h-3" />
              <span>Dernière mise à jour: {new Date(language.lastUpdated).toLocaleDateString('fr-FR')}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};