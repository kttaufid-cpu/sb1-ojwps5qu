import React from 'react';
import { useStore } from './store/useStore';
import { Onboarding } from './components/Onboarding';
import { UpgradeModal } from './components/UpgradeModal';
import { Navigation } from './components/layout/Navigation';
import { Header } from './components/layout/Header';
import { Dashboard } from './components/features/Dashboard';
import { TaskManager } from './components/TaskManager';
import { FinanceManager } from './components/FinanceManager';
import { DocumentManager } from './components/features/DocumentManager';
import { WellnessCoach } from './components/WellnessCoach';
import { GoalsCoach } from './components/features/GoalsCoach';
import { AIAssistant } from './components/AIAssistant';
import { Settings } from './components/Settings';

function App() {
  const { 
    user, 
    isAuthenticated, 
    currentView, 
    showOnboarding, 
    showUpgradeModal, 
    setShowUpgradeModal 
  } = useStore();

  if (showOnboarding || !isAuthenticated) {
    return <Onboarding />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'tasks':
        return <TaskManager />;
      case 'finance':
        return <FinanceManager />;
      case 'documents':
        return <DocumentManager />;
      case 'wellness':
        return <WellnessCoach />;
      case 'goals':
        return <GoalsCoach />;
      case 'assistant':
        return <AIAssistant />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navigation />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          {renderView()}
        </main>
      </div>
      
      <UpgradeModal 
        isOpen={showUpgradeModal} 
        onClose={() => setShowUpgradeModal(false)} 
      />
    </div>
  );
}

export default App;
