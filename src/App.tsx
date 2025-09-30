import React, { useState } from 'react';
import { Language } from './types';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthForm } from './components/AuthForm';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { LanguageCard } from './components/LanguageCard';
import { LanguageModal } from './components/LanguageModal';
import { LanguageDetail } from './components/LanguageDetail';
import { useLocalStorage } from './hooks/useLocalStorage';
import { calculateStats } from './utils/calculations';
import { sampleLanguages } from './data/sampleData';
import { Plus, BookOpen, Code2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [languages, setLanguages] = useLocalStorage<Language[]>('programming-languages', sampleLanguages);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLanguage, setEditingLanguage] = useState<Language | undefined>();
  const [selectedLanguage, setSelectedLanguage] = useState<Language | undefined>();

  const stats = calculateStats(languages);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Code2 className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthForm />;
  }

  if (selectedLanguage) {
    return (
      <div className="min-h-screen bg-theme-primary transition-colors duration-300">
        <Header />
        <LanguageDetail
          language={selectedLanguage}
          onBack={() => setSelectedLanguage(undefined)}
          onUpdateLanguage={(updatedLanguage) => {
            setLanguages(prev => 
              prev.map(lang => 
                lang.id === updatedLanguage.id ? updatedLanguage : lang
              )
            );
            setSelectedLanguage(updatedLanguage);
          }}
        />
      </div>
    );
  }

  const handleSaveLanguage = (language: Language) => {
    setLanguages(prev => {
      const existingIndex = prev.findIndex(l => l.id === language.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = language;
        return updated;
      } else {
        return [...prev, language];
      }
    });
  };

  const handleEditLanguage = (language: Language) => {
    setEditingLanguage(language);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingLanguage(undefined);
  };

  const handleViewLanguageDetails = (language: Language) => {
    setSelectedLanguage(language);
  };

  const handleDeleteLanguage = (languageId: string) => {
    const languageToDelete = languages.find(lang => lang.id === languageId);
    if (languageToDelete && window.confirm(`Êtes-vous sûr de vouloir supprimer le langage "${languageToDelete.name}" ? Cette action est irréversible et supprimera tous les modules et projets associés.`)) {
      setLanguages(prev => prev.filter(lang => lang.id !== languageId));
    }
  };

  return (
    <div className="min-h-screen bg-theme-primary transition-colors duration-300">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-theme-primary mb-2">
                Tableau de bord
              </h2>
              <p className="text-theme-secondary">
                Suivez vos progressions en programmation
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter un langage</span>
            </button>
          </div>

          <Dashboard stats={stats} />
        </div>

        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <BookOpen className="w-5 h-5 text-theme-secondary" />
            <h3 className="text-lg font-semibold text-theme-primary">
              Mes langages ({languages.length})
            </h3>
          </div>
        </div>

        {languages.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-theme-tertiary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-theme-primary mb-2">
              Aucun langage ajouté
            </h3>
            <p className="text-theme-secondary mb-4">
              Commencez à suivre vos progressions en ajoutant votre premier langage
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter mon premier langage</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {languages.map(language => (
              <LanguageCard
                key={language.id}
                language={language}
                onEdit={handleEditLanguage}
                onViewDetails={handleViewLanguageDetails}
                onDelete={handleDeleteLanguage}
              />
            ))}
          </div>
        )}

        <LanguageModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveLanguage}
          language={editingLanguage}
        />
      </main>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;