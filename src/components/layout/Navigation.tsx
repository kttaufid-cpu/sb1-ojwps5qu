import React from 'react';
import {
  Brain,
  LayoutDashboard,
  CheckSquare,
  BarChart3,
  FileText,
  Heart,
  Target,
  MessageSquare,
  Settings as SettingsIcon,
  Crown,
  Sparkles
} from 'lucide-react';
import { useStore } from '../../store/useStore';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'Task Manager', icon: CheckSquare },
  { id: 'finance', label: 'Finance', icon: BarChart3 },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'wellness', label: 'Wellness', icon: Heart },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'assistant', label: 'AI Assistant', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

export function Navigation() {
  const { currentView, setCurrentView, user } = useStore();

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col shadow-2xl border-r border-slate-700/50">
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold flex items-center gap-1">
              MindPilot
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h1>
            <p className="text-xs text-slate-400">AI Life Assistant</p>
          </div>
        </div>
        {user?.plan === 'premium' && (
          <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-amber-600/20 px-3 py-2 rounded-lg border border-amber-500/30">
            <Crown className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold text-amber-300">Premium</span>
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
                  : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}