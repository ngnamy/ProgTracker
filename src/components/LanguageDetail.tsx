import React from 'react';
import { Language } from '../types';
import { ModuleCard } from './ModuleCard';
import { ModuleModal } from './ModuleModal';
import { ProjectModal } from './ProjectModal';
import { ProjectCard } from './ProjectCard';
import { ArrowLeft, Plus, BookOpen, FolderOpen } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface LanguageDetailProps {
  language: Language;
  onBack: () => void;
  onUpdateLanguage: (language: Language) => void;
}

export const LanguageDetail: React.FC<LanguageDetailProps> = ({ 
  language, 
  onBack, 
  onUpdateLanguage 
}) => {
  const { theme } = useTheme();
  const [isModuleModalOpen, setIsModuleModalOpen] = React.useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = React.useState(false);
  const [editingModule, setEditingModule] = React.useState<any>(undefined);
  const [editingProject, setEditingProject] = React.useState<any>(undefined);
  const [selectedModule, setSelectedModule] = React.useState<any>(undefined);
  const [viewMode, setViewMode] = React.useState<'modules' | 'projects'>('modules');

  const handleToggleModuleComplete = (moduleId: string) => {
    const updatedModules = language.modules.map(module => {
      if (module.id === moduleId) {
        const completed = !module.completed;
        return {
          ...module,
          completed,
          completedAt: completed ? new Date().toISOString() : undefined,
          progress: completed ? 100 : module.progress
        };
      }
      return module;
    });

    const updatedLanguage = {
      ...language,
      modules: updatedModules,
      lastUpdated: new Date().toISOString()
    };

    onUpdateLanguage(updatedLanguage);
  };

  const handleUpdateModuleProgress = (moduleId: string, progress: number) => {
    const updatedModules = language.modules.map(module => {
      if (module.id === moduleId) {
        return {
          ...module,
          progress,
          completed: progress === 100,
          completedAt: progress === 100 ? new Date().toISOString() : undefined
        };
      }
      return module;
    });

    const updatedLanguage = {
      ...language,
      modules: updatedModules,
      lastUpdated: new Date().toISOString()
    };

    onUpdateLanguage(updatedLanguage);
  };

  const handleSaveModule = (module: any) => {
    const updatedModules = language.modules.some(m => m.id === module.id)
      ? language.modules.map(m => m.id === module.id ? module : m)
      : [...language.modules, module];

    const updatedLanguage = {
      ...language,
      modules: updatedModules,
      lastUpdated: new Date().toISOString()
    };

    onUpdateLanguage(updatedLanguage);
  };

  const handleSaveProject = (project: any) => {
    if (!selectedModule) return;

    const updatedModules = language.modules.map(module => {
      if (module.id === selectedModule.id) {
        const updatedProjects = module.projects.some(p => p.id === project.id)
          ? module.projects.map(p => p.id === project.id ? project : p)
          : [...module.projects, project];
        
        return { ...module, projects: updatedProjects };
      }
      return module;
    });

    const updatedLanguage = {
      ...language,
      modules: updatedModules,
      lastUpdated: new Date().toISOString()
    };

    onUpdateLanguage(updatedLanguage);
  };

  const handleToggleProjectComplete = (projectId: string) => {
    if (!selectedModule) return;

    const updatedModules = language.modules.map(module => {
      if (module.id === selectedModule.id) {
        const updatedProjects = module.projects.map(project => {
          if (project.id === projectId) {
            const completed = !project.completed;
            return {
              ...project,
              completed,
              completedAt: completed ? new Date().toISOString() : undefined
            };
          }
          return project;
        });
        return { ...module, projects: updatedProjects };
      }
      return module;
    });

    const updatedLanguage = {
      ...language,
      modules: updatedModules,
      lastUpdated: new Date().toISOString()
    };

    onUpdateLanguage(updatedLanguage);
    setSelectedModule({ ...selectedModule, projects: updatedModules.find(m => m.id === selectedModule.id)?.projects || [] });
  };

  const handleViewProjects = (module: any) => {
    setSelectedModule(module);
    setViewMode('projects');
  };

  const handleEditModule = (module: any) => {
    setEditingModule(module);
    setIsModuleModalOpen(true);
  };

  const handleEditProject = (project: any) => {
    setEditingProject(project);
    setIsProjectModalOpen(true);
  };

  const handleDeleteModule = (moduleId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce module ? Cette action est irréversible.')) {
      const updatedModules = language.modules.filter(module => module.id !== moduleId);
      
      const updatedLanguage = {
        ...language,
        modules: updatedModules,
        lastUpdated: new Date().toISOString()
      };

      onUpdateLanguage(updatedLanguage);
    }
  };

  const handleCloseModuleModal = () => {
    setIsModuleModalOpen(false);
    setEditingModule(undefined);
  };

  const handleCloseProjectModal = () => {
    setIsProjectModalOpen(false);
    setEditingProject(undefined);
  };

  const completedModules = language.modules.filter(m => m.completed).length;
  const totalModules = language.modules.length;
  const overallProgress = totalModules > 0 
    ? Math.round(language.modules.reduce((sum, m) => sum + m.progress, 0) / totalModules)
    : 0;

  if (viewMode === 'projects' && selectedModule) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <button
            onClick={() => setViewMode('modules')}
            className="flex items-center space-x-2 text-theme-secondary hover:text-theme-primary transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour aux modules</span>
          </button>

          <div className="flex items-center space-x-4 mb-6">
            <FolderOpen className="w-6 h-6 text-blue-600" />
            <h1 className="text-3xl font-bold text-theme-primary">{selectedModule.title}</h1>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              Projets
            </span>
          </div>

          <p className="text-gray-600 mb-6">{selectedModule.description}</p>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-theme-primary">
            Projets du module ({selectedModule.projects.length})
          </h2>
          <button 
            onClick={() => setIsProjectModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter un projet</span>
          </button>
        </div>

        {selectedModule.projects.length === 0 ? (
          <div className="text-center py-12 bg-theme-secondary rounded-xl border border-theme-primary">
            <FolderOpen className="w-16 h-16 text-theme-tertiary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-theme-primary mb-2">
              Aucun projet dans ce module
            </h3>
            <p className="text-theme-secondary mb-4">
              Ajoutez des projets pour mettre en pratique vos connaissances
            </p>
            <button 
              onClick={() => setIsProjectModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Créer mon premier projet</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {selectedModule.projects.map((project: any) => (
              <ProjectCard
                key={project.id}
                project={project}
                onToggleComplete={handleToggleProjectComplete}
                onEdit={handleEditProject}
              />
            ))}
          </div>
        )}

        <ProjectModal
          isOpen={isProjectModalOpen}
          onClose={handleCloseProjectModal}
          onSave={handleSaveProject}
          project={editingProject}
          moduleName={selectedModule.title}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-theme-secondary hover:text-theme-primary transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au tableau de bord</span>
        </button>

        <div className="flex items-center space-x-4 mb-6">
          <div 
            className="w-4 h-4 rounded-full" 
            style={{ backgroundColor: language.color }}
          />
          <h1 className="text-3xl font-bold text-theme-primary">{language.name}</h1>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            {language.level}
          </span>
        </div>

        <div className="relative backdrop-blur-xl rounded-xl shadow-lg p-6 mb-8 transition-all duration-300"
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
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-theme-primary">{overallProgress}%</div>
              <div className="text-sm text-theme-secondary">Progression globale</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-theme-primary">{completedModules}/{totalModules}</div>
              <div className="text-sm text-theme-secondary">Modules terminés</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-theme-primary">{language.hoursLearned}h</div>
              <div className="text-sm text-theme-secondary">Temps d'apprentissage</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-theme-primary">{language.projectsCompleted}</div>
              <div className="text-sm text-theme-secondary">Projets réalisés</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-theme-secondary" />
          <h2 className="text-xl font-semibold text-theme-primary">
            Modules d'apprentissage ({totalModules})
          </h2>
        </div>
        <button 
          onClick={() => setIsModuleModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter un module</span>
        </button>
      </div>

      {language.modules.length === 0 ? (
        <div className="text-center py-12 bg-theme-secondary rounded-xl border border-theme-primary">
          <BookOpen className="w-16 h-16 text-theme-tertiary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-theme-primary mb-2">
            Aucun module d'apprentissage
          </h3>
          <p className="text-theme-secondary mb-4">
            Commencez à structurer votre apprentissage en ajoutant des modules
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto">
            <Plus className="w-4 h-4" />
            <span>Créer mon premier module</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {language.modules.map(module => (
            <ModuleCard
              key={module.id}
              module={module}
              onToggleComplete={handleToggleModuleComplete}
              onUpdateProgress={handleUpdateModuleProgress}
              onViewProjects={handleViewProjects}
              onEdit={handleEditModule}
              onDelete={handleDeleteModule}
            />
          ))}
        </div>
      )}

      <ModuleModal
        isOpen={isModuleModalOpen}
        onClose={handleCloseModuleModal}
        onSave={handleSaveModule}
        module={editingModule}
        languageName={language.name}
      />
    </div>
  );
};