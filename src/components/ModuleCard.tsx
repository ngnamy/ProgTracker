import React from 'react';
import { Module } from '../types';
import { CheckCircle, Circle, Clock, BookOpen, Video, FileText, Code, Target, FolderOpen, Edit2, Trash2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface ModuleCardProps {
  module: Module;
  onToggleComplete: (moduleId: string) => void;
  onUpdateProgress: (moduleId: string, progress: number) => void;
  onViewProjects: (module: Module) => void;
  onEdit: (module: Module) => void;
  onDelete: (moduleId: string) => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ 
  module, 
  onToggleComplete, 
  onUpdateProgress,
  onViewProjects,
  onEdit,
  onDelete
}) => {
  const { theme } = useTheme();
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Facile': return 'bg-green-100 text-green-800';
      case 'Moyen': return 'bg-yellow-100 text-yellow-800';
      case 'Difficile': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'article': return FileText;
      case 'exercise': return Code;
      case 'project': return Target;
      default: return BookOpen;
    }
  };

  const completedResources = (module.resources || []).filter(r => r.completed).length;
  const completedProjects = (module.projects || []).filter(p => p.completed).length;

  return (
    <div className="relative backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group"
         style={{
           background: theme === 'dark' 
             ? module.completed 
               ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(30, 41, 59, 0.9) 100%)'
               : 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.7) 100%)'
             : module.completed
               ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(255,255,255,0.9) 100%)'
               : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
           backdropFilter: 'blur(20px)',
           WebkitBackdropFilter: 'blur(20px)',
           border: theme === 'dark' 
             ? module.completed ? '1px solid rgba(34, 197, 94, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)'
             : module.completed ? '1px solid rgba(34, 197, 94, 0.2)' : '1px solid rgba(255, 255, 255, 0.2)',
           boxShadow: theme === 'dark'
             ? '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
             : '0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.5)'
         }}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <button
                onClick={() => onToggleComplete(module.id)}
                className="text-gray-400 hover:text-green-600 transition-colors"
              >
                {module.completed ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>
              <h3 className={`text-lg font-semibold ${
                module.completed ? 'text-green-600 line-through' : 'text-theme-primary'
              }`}>
                {module.title}
              </h3>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onEdit(module)}
              className="p-2 text-gray-400 hover:text-blue-600 transition-colors rounded-lg hover:bg-blue-50"
              title="Modifier le module"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(module.id)}
              className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50"
              title="Supprimer le module"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="mb-4">
          <div className="flex-1">
            <p className="text-theme-secondary text-sm mb-3">{module.description}</p>
            
            <div className="flex items-center space-x-4 text-sm text-theme-tertiary mb-4">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{module.estimatedHours}h</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                {module.difficulty}
              </span>
            </div>
          </div>
        </div>

        {!module.completed && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-theme-secondary mb-2">
              <span>Progression</span>
              <span>{module.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${module.progress}%` }}
              />
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={module.progress}
              onChange={(e) => onUpdateProgress(module.id, parseInt(e.target.value))}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-theme-secondary">Ressources</span>
            <span className="text-theme-tertiary">{completedResources}/{(module.resources || []).length}</span>
          </div>
          <div className="space-y-1">
            {(module.resources || []).map(resource => {
              const IconComponent = getResourceIcon(resource.type);
              return (
                <div key={resource.id} className="flex items-center space-x-2 text-sm">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    resource.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'
                  }`}>
                    {resource.completed && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  <IconComponent className="w-4 h-4 text-theme-tertiary" />
                  <span className={resource.completed ? 'line-through text-theme-tertiary' : 'text-theme-secondary'}>
                    {resource.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {(module.projects || []).length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <FolderOpen className="w-4 h-4 text-theme-tertiary" />
                <span className="text-sm font-medium text-theme-secondary">Projets</span>
              </div>
              <span className="text-sm text-theme-tertiary">{completedProjects}/{(module.projects || []).length}</span>
            </div>
            <button
              onClick={() => onViewProjects(module)}
              className="w-full text-left text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              Voir les projets ({(module.projects || []).length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};