import React, { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { AppView } from '../types';

interface LayoutProps {
  children: ReactNode;
  onNavigate: (view: AppView) => void;
  currentView: AppView;
}

export const Layout: React.FC<LayoutProps> = ({ children, onNavigate, currentView }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-dark group/design-root overflow-x-hidden text-white">
      <div className="layout-container flex h-full grow flex-col">
        <Header onNavigate={onNavigate} currentView={currentView} />
        <div className="flex flex-1 justify-center py-5 px-4 sm:px-10 md:px-20 lg:px-40">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <main className="flex-1 w-full">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};