import { Module } from '../types';

export const getDefaultModules = (languageName: string): Module[] => {
  const baseModules: Record<string, Module[]> = {
    JavaScript: [
      {
        id: 'js-basics',
        title: 'Fondamentaux JavaScript',
        description: 'Variables, types de données, opérateurs et structures de contrôle',
        difficulty: 'Facile',
        estimatedHours: 15,
        completed: false,
        progress: 0,
        resources: [
          { id: 'js-1', title: 'Variables et types', type: 'video', completed: false },
          { id: 'js-2', title: 'Conditions et boucles', type: 'article', completed: false },
          { id: 'js-3', title: 'Exercices pratiques', type: 'exercise', completed: false }
        ],
        projects: [
          {
            id: 'js-calc-project',
            title: 'Calculatrice Interactive',
            description: 'Créer une calculatrice fonctionnelle avec interface utilisateur moderne',
            difficulty: 'Moyen',
            estimatedHours: 8,
            technologies: ['JavaScript', 'HTML', 'CSS'],
            requirements: [
              'Interface utilisateur intuitive',
              'Opérations de base (+, -, *, /)',
              'Gestion des erreurs',
              'Design responsive'
            ],
            completed: false
          }
        ]
      },
      {
        id: 'js-functions',
        title: 'Fonctions et Scope',
        description: 'Fonctions, closures, hoisting et portée des variables',
        difficulty: 'Moyen',
        estimatedHours: 12,
        completed: false,
        progress: 0,
        resources: [
          { id: 'js-4', title: 'Déclaration de fonctions', type: 'video', completed: false },
          { id: 'js-5', title: 'Closures expliquées', type: 'article', completed: false },
          { id: 'js-6', title: 'Projet: Calculatrice', type: 'project', completed: false }
        ],
        projects: []
      },
      {
        id: 'js-dom',
        title: 'Manipulation du DOM',
        description: 'Sélection d\'éléments, événements et modification du DOM',
        difficulty: 'Moyen',
        estimatedHours: 18,
        completed: false,
        progress: 0,
        resources: [
          { id: 'js-7', title: 'Sélecteurs DOM', type: 'video', completed: false },
          { id: 'js-8', title: 'Gestion des événements', type: 'article', completed: false },
          { id: 'js-9', title: 'Projet: Todo List', type: 'project', completed: false }
        ],
        projects: [
          {
            id: 'js-todo-project',
            title: 'Application Todo List',
            description: 'Développer une application de gestion de tâches complète',
            difficulty: 'Moyen',
            estimatedHours: 12,
            technologies: ['JavaScript', 'HTML', 'CSS', 'LocalStorage'],
            requirements: [
              'Ajouter/supprimer des tâches',
              'Marquer comme terminé',
              'Filtrage par statut',
              'Sauvegarde locale',
              'Interface responsive'
            ],
            completed: false
          }
        ]
      },
      {
        id: 'js-async',
        title: 'Programmation Asynchrone',
        description: 'Promises, async/await et gestion des API',
        difficulty: 'Difficile',
        estimatedHours: 20,
        completed: false,
        progress: 0,
        resources: [
          { id: 'js-10', title: 'Promises et async/await', type: 'video', completed: false },
          { id: 'js-11', title: 'Fetch API', type: 'article', completed: false },
          { id: 'js-12', title: 'Projet: App météo', type: 'project', completed: false }
        ],
        projects: [
          {
            id: 'js-weather-project',
            title: 'Application Météo',
            description: 'Créer une app météo utilisant une API externe',
            difficulty: 'Difficile',
            estimatedHours: 15,
            technologies: ['JavaScript', 'Fetch API', 'HTML', 'CSS'],
            requirements: [
              'Intégration API météo',
              'Géolocalisation',
              'Prévisions sur plusieurs jours',
              'Gestion des erreurs réseau',
              'Interface moderne'
            ],
            completed: false
          }
        ]
      }
    ],
    Python: [
      {
        id: 'py-basics',
        title: 'Syntaxe Python',
        description: 'Variables, types, structures de données de base',
        difficulty: 'Facile',
        estimatedHours: 12,
        completed: false,
        progress: 0,
        resources: [
          { id: 'py-1', title: 'Variables et types Python', type: 'video', completed: false },
          { id: 'py-2', title: 'Listes et dictionnaires', type: 'article', completed: false },
          { id: 'py-3', title: 'Exercices de base', type: 'exercise', completed: false }
        ],
        projects: []
      },
      {
        id: 'py-oop',
        title: 'Programmation Orientée Objet',
        description: 'Classes, objets, héritage et polymorphisme',
        difficulty: 'Moyen',
        estimatedHours: 16,
        completed: false,
        progress: 0,
        resources: [
          { id: 'py-4', title: 'Classes et objets', type: 'video', completed: false },
          { id: 'py-5', title: 'Héritage en Python', type: 'article', completed: false },
          { id: 'py-6', title: 'Projet: Système de gestion', type: 'project', completed: false }
        ],
        projects: [
          {
            id: 'py-management-project',
            title: 'Système de Gestion de Bibliothèque',
            description: 'Développer un système de gestion pour une bibliothèque',
            difficulty: 'Moyen',
            estimatedHours: 20,
            technologies: ['Python', 'POO', 'JSON'],
            requirements: [
              'Gestion des livres et auteurs',
              'Système d\'emprunt',
              'Interface en ligne de commande',
              'Sauvegarde des données'
            ],
            completed: false
          }
        ]
      },
      {
        id: 'py-libs',
        title: 'Bibliothèques Populaires',
        description: 'NumPy, Pandas, Requests et autres librairies essentielles',
        difficulty: 'Moyen',
        estimatedHours: 25,
        completed: false,
        progress: 0,
        resources: [
          { id: 'py-7', title: 'Introduction à NumPy', type: 'video', completed: false },
          { id: 'py-8', title: 'Pandas pour l\'analyse', type: 'article', completed: false },
          { id: 'py-9', title: 'Projet: Analyse de données', type: 'project', completed: false }
        ],
        projects: [
          {
            id: 'py-data-project',
            title: 'Analyse de Données de Vente',
            description: 'Analyser des données de vente avec visualisations',
            difficulty: 'Difficile',
            estimatedHours: 25,
            technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
            requirements: [
              'Nettoyage des données',
              'Analyses statistiques',
              'Graphiques et visualisations',
              'Rapport d\'analyse'
            ],
            completed: false
          }
        ]
      }
    ],
    TypeScript: [
      {
        id: 'ts-basics',
        title: 'Types de Base',
        description: 'Types primitifs, interfaces et types union',
        difficulty: 'Moyen',
        estimatedHours: 10,
        completed: false,
        progress: 0,
        resources: [
          { id: 'ts-1', title: 'Types primitifs', type: 'video', completed: false },
          { id: 'ts-2', title: 'Interfaces et types', type: 'article', completed: false },
          { id: 'ts-3', title: 'Exercices de typage', type: 'exercise', completed: false }
        ],
        projects: []
      },
      {
        id: 'ts-advanced',
        title: 'Types Avancés',
        description: 'Generics, types conditionnels et utilitaires',
        difficulty: 'Difficile',
        estimatedHours: 15,
        completed: false,
        progress: 0,
        resources: [
          { id: 'ts-4', title: 'Generics en TypeScript', type: 'video', completed: false },
          { id: 'ts-5', title: 'Types utilitaires', type: 'article', completed: false },
          { id: 'ts-6', title: 'Projet: API typée', type: 'project', completed: false }
        ],
        projects: [
          {
            id: 'ts-api-project',
            title: 'API REST Typée',
            description: 'Créer une API REST complètement typée avec TypeScript',
            difficulty: 'Difficile',
            estimatedHours: 30,
            technologies: ['TypeScript', 'Node.js', 'Express', 'MongoDB'],
            requirements: [
              'Endpoints CRUD complets',
              'Validation des types',
              'Gestion d\'erreurs typée',
              'Documentation automatique'
            ],
            completed: false
          }
        ]
      }
    ]
  };

  return baseModules[languageName] || [
    {
      id: 'generic-1',
      title: 'Fondamentaux',
      description: `Bases et syntaxe de ${languageName}`,
      difficulty: 'Facile',
      estimatedHours: 15,
      completed: false,
      progress: 0,
      resources: [
        { id: 'gen-1', title: 'Introduction', type: 'video', completed: false },
        { id: 'gen-2', title: 'Syntaxe de base', type: 'article', completed: false },
        { id: 'gen-3', title: 'Premier projet', type: 'project', completed: false }
      ],
      projects: []
    },
    {
      id: 'generic-2',
      title: 'Concepts Intermédiaires',
      description: `Concepts avancés de ${languageName}`,
      difficulty: 'Moyen',
      estimatedHours: 20,
      completed: false,
      progress: 0,
      resources: [
        { id: 'gen-4', title: 'Concepts avancés', type: 'video', completed: false },
        { id: 'gen-5', title: 'Bonnes pratiques', type: 'article', completed: false },
        { id: 'gen-6', title: 'Projet intermédiaire', type: 'project', completed: false }
      ],
      projects: []
    }
  ];
};