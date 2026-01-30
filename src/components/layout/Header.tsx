import React from 'react';
import { Bell, Search, User, LogOut, Crown } from 'lucide-react';
import { Button } from '../ui/Button';
import { useStore } from '../../store/useStore';

export function Header() {
  const { user, setUser, setShowUpgradeModal } = useStore();

  const handleSignOut = () => {
    setUser(null);
  };

  return (
    <header className="bg-slate-800/50 border-b border-slate-700/50 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search anything..."
              className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 w-80"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user?.plan === 'free' && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowUpgradeModal(true)}
              className="border-amber-500/50 text-amber-300 hover:bg-amber-500/10"
            >
              <Crown className="w-4 h-4" />
              Upgrade
            </Button>
          )}

          <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 pl-3 border-l border-slate-700">
            <div className="text-right">
              <p className="text-sm font-medium text-white">
                {user?.email?.split('@')[0] || 'User'}
              </p>
              <p className="text-xs text-slate-400 capitalize">
                {user?.plan || 'Free'} Plan
              </p>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSignOut}
              className="text-slate-400 hover:text-red-400"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}