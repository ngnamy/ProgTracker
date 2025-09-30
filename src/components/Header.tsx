import React, { useState } from 'react';
import { Code, TrendingUp, LogOut, User, Menu, X, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from '../contexts/ThemeContext';
import { UserProfile } from './UserProfile';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="bg-theme-secondary shadow-sm border-b border-theme-primary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo et titre */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
              <Code className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-theme-primary">ProgTracker</h1>
              <p className="text-sm text-theme-tertiary hidden md:block">Suivez vos progressions</p>
            </div>
            <div className="sm:hidden">
              <h1 className="text-lg font-bold text-theme-primary">ProgTracker</h1>
            </div>
          </div>

          {/* Navigation desktop et tablette */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-blue-600">
              <TrendingUp className="w-5 h-5" />
              <span className="font-medium">Tableau de bord</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <ThemeToggle />
              <button
                onClick={() => setIsProfileOpen(true)}
                className="flex items-center space-x-2 p-2 text-theme-secondary hover:text-theme-primary hover:bg-theme-tertiary rounded-lg transition-colors"
                title="Mon profil"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium">{user?.name}</span>
              </button>
              <button
                onClick={logout}
                className="p-2 text-theme-tertiary hover:text-theme-primary hover:bg-theme-tertiary rounded-lg transition-colors"
                title="Se déconnecter"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation tablette (md) */}
          <div className="hidden sm:flex md:hidden items-center space-x-3">
            <ThemeToggle />
            <button
              onClick={() => setIsProfileOpen(true)}
              className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              title="Mon profil"
            >
              <User className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={logout}
              className="p-2 text-theme-tertiary hover:text-theme-primary hover:bg-theme-tertiary rounded-lg transition-colors"
              title="Se déconnecter"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          {/* Bouton menu mobile */}
          <div className="sm:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-theme-primary hover:bg-theme-tertiary rounded-lg transition-all duration-300 hover:scale-110"
              aria-label="Menu"
            >
              <div className="relative w-6 h-6">
                <Menu className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  isMobileMenuOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                }`} />
                <X className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  isMobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                }`} />
              </div>
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <div className={`sm:hidden border-t border-theme-primary transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className={`relative backdrop-blur-xl rounded-b-2xl shadow-lg overflow-hidden transition-all duration-500 ease-out transform ${
            isMobileMenuOpen ? 'translate-y-0 scale-100' : '-translate-y-4 scale-95'
          }`}
                 style={{
                   background: theme === 'dark' 
                     ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(51, 65, 85, 0.9) 100%)'
                     : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
                   backdropFilter: 'blur(20px)',
                   WebkitBackdropFilter: 'blur(20px)',
                   border: theme === 'dark' 
                     ? '1px solid rgba(255, 255, 255, 0.1)'
                     : '1px solid rgba(255, 255, 255, 0.2)',
                 }}>
              <div className={`px-4 py-4 space-y-4 transition-all duration-700 ease-out ${
                isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}>
                {/* Informations utilisateur */}
                <button
                  onClick={() => {
                    setIsProfileOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-500 ease-out hover:bg-blue-50 dark:hover:bg-blue-900/20 ${
                    isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                  }`}
                  style={{
                    background: theme === 'dark' 
                      ? 'rgba(51, 65, 85, 0.5)' 
                      : 'rgba(248, 250, 252, 0.8)'
                  }}>
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-theme-primary">{user?.name}</p>
                    <p className="text-xs text-theme-tertiary">Voir le profil</p>
                  </div>
                  <Settings className="w-4 h-4 text-theme-tertiary ml-auto" />
                </button>

                {/* Navigation */}
                <div className={`flex items-center space-x-2 text-blue-600 p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-500 ease-out delay-100 ${
                  isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}>
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-medium">Tableau de bord</span>
                </div>

                {/* Bouton déconnexion */}
                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-2 text-red-600 p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-500 ease-out delay-200 ${
                    isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                  }`}
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Se déconnecter</span>
                </button>
              </div>
          </div>
        </div>
      </div>

      {/* Modal de profil */}
      <UserProfile 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
      />
    </header>
  );
};