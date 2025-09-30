import React, { useState, useEffect } from 'react';
import { Module } from '../types';
import { X, Save, Plus, Trash2 } from 'lucide-react';

interface ModuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (module: Module) => void;
  module?: Module;
  languageName: string;
}

const difficultyOptions = ['Facile', 'Moyen', 'Difficile'] as const;
const resourceTypes = [
  { value: 'video', label: 'Vidéo' },
  { value: 'article', label: 'Article' },
  { value: 'exercise', label: 'Exercice' },
  { value: 'project', label: 'Projet' }
] as const;

export const ModuleModal: React.FC<ModuleModalProps> = ({
  isOpen,
  onClose,
  onSave,
  module,
  languageName
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'Moyen' as Module['difficulty'],
    estimatedHours: 10,
    resources: [{ id: '', title: '', type: 'video' as const, completed: false, description: '' }],
    projects: [] as any[]
  });

  useEffect(() => {
    if (module) {
      setFormData({
        title: module.title,
        description: module.description,
        difficulty: module.difficulty,
        estimatedHours: module.estimatedHours,
        resources: module.resources.length > 0 ? module.resources : [{ id: '', title: '', type: 'video', completed: false, description: '' }],
        projects: module.projects || []
      });
    } else {
      setFormData({
        title: '',
        description: '',
        difficulty: 'Moyen',
        estimatedHours: 10,
        resources: [{ id: '', title: '', type: 'video', completed: false, description: '' }],
        projects: []
      });
    }
  }, [module]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newModule: Module = {
      id: module?.id || Date.now().toString(),
      ...formData,
      completed: module?.completed || false,
      progress: module?.progress || 0,
      projects: formData.projects.map(project => ({
        ...project,
        id: project.id || Date.now().toString() + Math.random()
      })),
      resources: formData.resources.map(resource => ({
        ...resource,
        id: resource.id || Date.now().toString() + Math.random()
      }))
    };

    onSave(newModule);
    onClose();
  };

  const addResource = () => {
    setFormData({
      ...formData,
      resources: [...formData.resources, { id: '', title: '', type: 'video', completed: false, description: '' }]
    });
  };

  const removeResource = (index: number) => {
    setFormData({
      ...formData,
      resources: formData.resources.filter((_, i) => i !== index)
    });
  };

  const updateResource = (index: number, field: string, value: any) => {
    const updatedResources = formData.resources.map((resource, i) => 
      i === index ? { ...resource, [field]: value } : resource
    );
    setFormData({ ...formData, resources: updatedResources });
  };

  const addProject = () => {
    setFormData({
      ...formData,
      projects: [...formData.projects, { 
        id: '', 
        title: '', 
        description: '', 
        difficulty: 'Moyen',
        completed: false,
        githubUrl: '',
        liveUrl: ''
      }]
    });
  };

  const removeProject = (index: number) => {
    setFormData({
      ...formData,
      projects: formData.projects.filter((_, i) => i !== index)
    });
  };

  const updateProject = (index: number, field: string, value: any) => {
    const updatedProjects = formData.projects.map((project, i) => 
      i === index ? { ...project, [field]: value } : project
    );
    setFormData({ ...formData, projects: updatedProjects });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {module ? 'Modifier' : 'Ajouter'} un module - {languageName}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Titre du module *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: Programmation orientée objet"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Décrivez ce que ce module va enseigner..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulté
              </label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as Module['difficulty'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {difficultyOptions.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Heures estimées
              </label>
              <input
                type="number"
                min="1"
                max="200"
                value={formData.estimatedHours}
                onChange={(e) => setFormData({ ...formData, estimatedHours: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Ressources d'apprentissage</h3>
              <button
                type="button"
                onClick={addResource}
                className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter</span>
              </button>
            </div>

            <div className="space-y-4">
              {formData.resources.map((resource, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-700">Ressource {index + 1}</h4>
                    {formData.resources.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeResource(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Titre *
                      </label>
                      <input
                        type="text"
                        required
                        value={resource.title}
                        onChange={(e) => updateResource(index, 'title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Nom de la ressource"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Type
                      </label>
                      <select
                        value={resource.type}
                        onChange={(e) => updateResource(index, 'type', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      >
                        {resourceTypes.map(type => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        URL (optionnel)
                      </label>
                      <input
                        type="url"
                        value={resource.url || ''}
                        onChange={(e) => updateResource(index, 'url', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="https://..."
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Description (optionnel)
                      </label>
                      <textarea
                        value={resource.description || ''}
                        onChange={(e) => updateResource(index, 'description', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                        placeholder="Description de la ressource..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Projets pratiques</h3>
              <button
                type="button"
                onClick={addProject}
                className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-1 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un projet</span>
              </button>
            </div>

            {formData.projects.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-gray-500 text-sm">Aucun projet ajouté pour ce module</p>
                <p className="text-gray-400 text-xs mt-1">Les projets permettent de mettre en pratique les connaissances</p>
              </div>
            ) : (
              <div className="space-y-4">
                {formData.projects.map((project, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 bg-green-50">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-700">Projet {index + 1}</h4>
                      <button
                        type="button"
                        onClick={() => removeProject(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                          Titre du projet *
                        </label>
                        <input
                          type="text"
                          required
                          value={project.title}
                          onChange={(e) => updateProject(index, 'title', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                          placeholder="Ex: Calculatrice en ligne"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                          Difficulté
                        </label>
                        <select
                          value={project.difficulty}
                          onChange={(e) => updateProject(index, 'difficulty', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                        >
                          {difficultyOptions.map(difficulty => (
                            <option key={difficulty} value={difficulty}>{difficulty}</option>
                          ))}
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                          Description *
                        </label>
                        <textarea
                          required
                          value={project.description}
                          onChange={(e) => updateProject(index, 'description', e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm resize-none"
                          placeholder="Décrivez ce que ce projet va permettre d'apprendre..."
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                          URL GitHub (optionnel)
                        </label>
                        <input
                          type="url"
                          value={project.githubUrl || ''}
                          onChange={(e) => updateProject(index, 'githubUrl', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                          placeholder="https://github.com/..."
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                          URL Live (optionnel)
                        </label>
                        <input
                          type="url"
                          value={project.liveUrl || ''}
                          onChange={(e) => updateProject(index, 'liveUrl', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                          placeholder="https://monprojet.com"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{module ? 'Modifier' : 'Créer'} le module</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};