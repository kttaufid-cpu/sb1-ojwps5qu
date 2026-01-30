import { Heart, TrendingUp, Activity, Target, Plus, Smile } from 'lucide-react';
import { useState } from 'react';

interface WellnessEntry {
  id: string;
  date: string;
  mood: 'excellent' | 'good' | 'neutral' | 'poor' | 'terrible';
  energyLevel: number;
  notes: string;
}

interface Goal {
  id: string;
  title: string;
  category: string;
  progress: number;
  target: string;
}

interface Routine {
  id: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  isActive: boolean;
  tasks: string[];
}

export function WellnessCoach() {
  const [entries, setEntries] = useState<WellnessEntry[]>([
    { id: '1', date: '2026-01-29', mood: 'good', energyLevel: 8, notes: 'Great workout today' },
    { id: '2', date: '2026-01-28', mood: 'excellent', energyLevel: 9, notes: 'Productive meeting and great sleep' },
    { id: '3', date: '2026-01-27', mood: 'neutral', energyLevel: 5, notes: 'Stressful day at work' },
  ]);

  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', title: 'Run 5K', category: 'Fitness', progress: 65, target: 'March 2026' },
    { id: '2', title: 'Read 12 books', category: 'Learning', progress: 3, target: 'December 2026' },
    { id: '3', title: 'Meditation streak', category: 'Wellness', progress: 25, target: '100 days' },
  ]);

  const [routines, setRoutines] = useState<Routine[]>([
    { id: '1', name: 'Morning Meditation', frequency: 'daily', isActive: true, tasks: ['15 min meditation', 'Journaling'] },
    { id: '2', name: 'Evening Walk', frequency: 'daily', isActive: true, tasks: ['30 min walk', 'Fresh air'] },
    { id: '3', name: 'Weekly Planning', frequency: 'weekly', isActive: true, tasks: ['Review goals', 'Plan week'] },
  ]);

  const moodEmojis = {
    excellent: { emoji: '😄', color: 'text-green-400', bg: 'bg-green-500/20' },
    good: { emoji: '🙂', color: 'text-teal-400', bg: 'bg-teal-500/20' },
    neutral: { emoji: '😐', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
    poor: { emoji: '😟', color: 'text-orange-400', bg: 'bg-orange-500/20' },
    terrible: { emoji: '😢', color: 'text-red-400', bg: 'bg-red-500/20' },
  };

  const toggleRoutine = (id: string) => {
    setRoutines(routines.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r));
  };

  const averageMood = entries.length > 0 ? Math.round((entries.length * 5) / 10) : 0;
  const averageEnergy = entries.length > 0 ? Math.round(entries.reduce((sum, e) => sum + e.energyLevel, 0) / entries.length) : 0;

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">AI Wellness Coach</h1>
        <p className="text-slate-400">Personalized routines, wellness insights, and habit tracking automation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 rounded-lg bg-gradient-to-br from-pink-900/40 to-red-950/40 border border-pink-500/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-pink-400 text-sm font-medium">Average Mood</span>
            <Heart className="w-4 h-4 text-pink-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">{moodEmojis.good.emoji}</h2>
          <p className="text-xs text-pink-400 mt-2">Trending positive this week</p>
        </div>

        <div className="p-6 rounded-lg bg-gradient-to-br from-yellow-900/40 to-orange-950/40 border border-yellow-500/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-yellow-400 text-sm font-medium">Energy Level</span>
            <Activity className="w-4 h-4 text-yellow-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">{averageEnergy}/10</h2>
          <p className="text-xs text-yellow-400 mt-2">Average from last 7 days</p>
        </div>

        <div className="p-6 rounded-lg bg-gradient-to-br from-teal-900/40 to-cyan-950/40 border border-teal-500/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-teal-400 text-sm font-medium">Streak</span>
            <TrendingUp className="w-4 h-4 text-teal-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">25</h2>
          <p className="text-xs text-teal-400 mt-2">Days of meditation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Wellness Tracking</h2>
            <button className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white rounded-lg font-medium text-sm transition-all">
              <Plus className="w-4 h-4" />
              Log Entry
            </button>
          </div>
          <div className="space-y-3">
            {entries.map(entry => {
              const moodData = moodEmojis[entry.mood];
              return (
                <div key={entry.id} className="p-4 rounded-lg bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50">
                  <div className="flex items-start gap-3 mb-2">
                    <div className={`text-2xl ${moodData.bg} p-2 rounded-lg`}>
                      {moodData.emoji}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-white capitalize">{entry.mood} mood</span>
                        <span className="text-xs text-slate-400">{new Date(entry.date).toLocaleDateString()}</span>
                      </div>
                      <p className="text-sm text-slate-400">{entry.notes}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 ml-11">
                    <Activity className="w-3 h-3" />
                    <span>Energy: {entry.energyLevel}/10</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Personal Goals</h2>
          <div className="space-y-3">
            {goals.map(goal => (
              <div key={goal.id} className="p-4 rounded-lg bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-white">{goal.title}</h3>
                    <p className="text-xs text-slate-400">{goal.category}</p>
                  </div>
                  <span className="text-sm font-bold text-teal-400">{goal.progress}%</span>
                </div>
                <div className="space-y-2">
                  <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400">{goal.target}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Active Routines</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {routines.map(routine => (
            <div key={routine.id} className={`p-4 rounded-lg border transition-all ${
              routine.isActive
                ? 'bg-gradient-to-r from-teal-900/40 to-cyan-900/40 border-teal-500/30'
                : 'bg-slate-800/40 border-slate-700/50 opacity-60'
            }`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className={`font-semibold ${routine.isActive ? 'text-white' : 'text-slate-500'}`}>
                    {routine.name}
                  </h3>
                  <p className={`text-xs ${routine.isActive ? 'text-teal-400' : 'text-slate-500'}`}>
                    {routine.frequency.charAt(0).toUpperCase() + routine.frequency.slice(1)}
                  </p>
                </div>
                <button
                  onClick={() => toggleRoutine(routine.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    routine.isActive
                      ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                      : 'bg-slate-700/50 text-slate-400 border border-slate-600/50'
                  }`}
                >
                  {routine.isActive ? 'Active' : 'Inactive'}
                </button>
              </div>
              <ul className="space-y-1">
                {routine.tasks.map((task, idx) => (
                  <li key={idx} className="text-sm text-slate-300 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${routine.isActive ? 'bg-teal-400' : 'bg-slate-600'}`} />
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-lg border border-teal-500/30 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 backdrop-blur-sm">
        <h3 className="font-semibold text-teal-300 mb-3">Wellness Insights</h3>
        <ul className="text-sm text-slate-300 space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-teal-400 mt-1">•</span>
            <span>Your meditation routine has improved mood consistency by 23% this month</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-400 mt-1">•</span>
            <span>Energy levels peak on days with morning exercise - keep it up!</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-400 mt-1">•</span>
            <span>Personalized routine recommendations: Add an evening wind-down routine</span>
          </li>
        </ul>
      </div>
    </div>
  );
}