import React from 'react';
import { Project } from '../types';
import { CheckCircle, Circle, Clock, Code, Github, ExternalLink, CreditCard as Edit2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface ProjectCardProps {
  project: Project;
  onToggleComplete: (projectId: string) => void;
  onEdit: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  onToggleComplete,
  onEdit 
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

  return (
    <div className="relative backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group"
         style={{
           background: theme === 'dark' 
             ? project.completed 
               ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(30, 41, 59, 0.9) 100%)'
               : 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(51, 65, 85, 0.7) 100%)'
             : project.completed
               ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(255,255,255,0.9) 100%)'
               : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
           backdropFilter: 'blur(20px)',
           WebkitBackdropFilter: 'blur(20px)',
           border: theme === 'dark' 
             ? project.completed ? '1px solid rgba(34, 197, 94, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)'
             : project.completed ? '1px solid rgba(34, 197, 94, 0.2)' : '1px solid rgba(255, 255, 255, 0.2)',
           boxShadow: theme === 'dark'
             ? '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
             : '0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.5)'
         }}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <button
                onClick={() => onToggleComplete(project.id)}
                className="text-gray-400 hover:text-green-600 transition-colors"
              >
                {project.completed ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>
              <h3 className={`text-lg font-semibold ${
                project.completed ? 'text-green-600 line-through' : 'text-theme-primary'
              }`}>
                {project.title}
              </h3>
            </div>
            <p className="text-theme-secondary text-sm mb-3">{project.description}</p>
            
            <div className="flex items-center space-x-4 text-sm text-theme-tertiary mb-4">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{project.estimatedHours}h</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                {project.difficulty}
              </span>
            </div>
          </div>
          <button
            onClick={() => onEdit(project)}
            className={`p-2 backdrop-blur-sm rounded-xl transition-all duration-300 hover:scale-110 ${
              theme === 'dark'
                ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/40 border border-slate-600/20 hover:border-slate-500/40'
                : 'text-gray-500 hover:text-gray-700 hover:bg-white/40 border border-white/20 hover:border-white/40'
            }`}
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>

        {project.technologies.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center space-x-1 mb-2">
              <Code className="w-4 h-4 text-theme-tertiary" />
              <span className="text-sm font-medium text-theme-secondary">Technologies</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.requirements.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-theme-secondary mb-2">Exigences</h4>
            <ul className="space-y-1">
              {project.requirements.slice(0, 3).map((req, index) => (
                <li key={index} className="text-sm text-theme-secondary flex items-start">
                  <span className="w-1.5 h-1.5 bg-theme-tertiary rounded-full mt-2 mr-2 flex-shrink-0" />
                  {req}
                </li>
              ))}
              {project.requirements.length > 3 && (
                <li className="text-sm text-theme-tertiary italic">
                  +{project.requirements.length - 3} autres exigences...
                </li>
              )}
            </ul>
          </div>
        )}

        <div className="flex items-center space-x-3 pt-4 border-t border-theme-primary">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-sm text-theme-secondary hover:text-theme-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-sm text-theme-secondary hover:text-theme-primary transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Demo</span>
            </a>
          )}
          {project.completedAt && (
            <span className="text-xs text-theme-tertiary">
              Terminé le {new Date(project.completedAt).toLocaleDateString('fr-FR')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};