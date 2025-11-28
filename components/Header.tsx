import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  onNavigate: (view: AppView) => void;
  currentView: AppView;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-dark px-4 sm:px-10 py-3 bg-background-dark/80 backdrop-blur-sm sticky top-0 z-50">
      <div 
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => onNavigate(AppView.PARTICIPANTS)}
      >
        <img 
          src="/Logo.png"
          alt="Fracktal Logo"
          className="h-10 object-contain"
        />
      </div>

      <div className="hidden md:flex flex-1 items-center justify-end gap-8">
        <nav className="flex items-center gap-9">
          <button 
            className={`text-sm font-medium leading-normal transition-colors ${currentView === AppView.PARTICIPANTS ? 'text-white' : 'text-white/70 hover:text-white'}`}
            onClick={() => onNavigate(AppView.PARTICIPANTS)}
          >
            Participantes
          </button>
          <button 
            className={`text-sm font-medium leading-normal transition-colors ${currentView === AppView.RULES ? 'text-white' : 'text-white/70 hover:text-white'}`}
            onClick={() => onNavigate(AppView.RULES)}
          >
            Regras
          </button>
        </nav>
        <button 
          onClick={() => onNavigate(AppView.WIZARD)}
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-white text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white/90 transition-colors"
        >
          <span className="truncate">Inscrever-se</span>
        </button>
      </div>
    </header>
  );
};