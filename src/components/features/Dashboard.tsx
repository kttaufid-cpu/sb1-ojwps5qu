import React from 'react';
import { useStore } from '../../store/useStore';
import {
  CheckSquare,
  BarChart3,
  FileText,
  Heart,
  Target,
  Crown,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Zap
} from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

export function Dashboard() {
  const { user, tasks, transactions, documents, wellnessEntries, goals } = useStore();

  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const activeGoals = goals.filter(g => g.status === 'active').length;

  const features = [
    {
      id: 'tasks',
      title: 'AI Task Manager',
      description: 'Auto-generated tasks with smart prioritization',
      icon: CheckSquare,
      color: 'from-blue-500 to-cyan-500',
      stats: `${tasks.length} tasks this month`,
      premium: true,
    },
    {
      id: 'finance',
      title: 'AI Finance Manager',
      description: 'Auto-categorized expenses and financial forecasting',
      icon: BarChart3,
      color: 'from-green-500 to-emerald-500',
      stats: `$${totalIncome.toFixed(0)} income tracked`,
      premium: true,
    },
    {
      id: 'documents',
      title: 'AI Document Manager',
      description: 'Unlimited cloud storage with automatic AI sorting',
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
      stats: `${documents.length} documents organized`,
      premium: true,
    },
    {
      id: 'wellness',
      title: 'AI Wellness Coach',
      description: 'Personalized routines and habit tracking',
      icon: Heart,
      color: 'from-red-500 to-rose-500',
      stats: `${wellnessEntries.length}-day streak`,
      premium: true,
    },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome back, {user?.email?.split('@')[0]}! 👋
            </h1>
            <p className="text-slate-400 text-lg">Your AI personal assistant is ready to help you organize life</p>
          </div>
        </div>

        {user?.plan === 'premium' && (
          <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 w-fit">
            <Crown className="w-5 h-5 text-amber-400" />
            <span className="text-amber-300 font-semibold">Premium Account Active</span>
            <Sparkles className="w-4 h-4 text-amber-400 ml-auto" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card variant="gradient" className="p-6 border-teal-500/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-teal-300 font-semibold">Daily Productivity</h3>
            <TrendingUp className="w-5 h-5 text-teal-400" />
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Tasks completed</span>
                <span className="text-teal-300 font-bold">{completedTasks}/{tasks.length}</span>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-teal-500 to-cyan-500" 
                  style={{ width: `${tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0}%` }} 
                />
              </div>
            </div>
            <p className="text-xs text-slate-400">On track for a productive day!</p>
          </div>
        </Card>

        <Card variant="gradient" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Quick Stats</h3>
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl font-bold text-white">{activeGoals}</p>
              <p className="text-xs text-slate-400">Active goals</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">${totalIncome.toFixed(0)}</p>
              <p className="text-xs text-slate-400">Monthly tracked</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Your AI Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.id}
                variant="gradient"
                className="p-6 hover:border-slate-600/50 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  {feature.premium && (
                    <Crown className="w-4 h-4 text-amber-400" />
                  )}
                </div>
                <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                <p className="text-sm text-slate-400 mb-3">{feature.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-teal-400 font-medium">{feature.stats}</span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass" className="p-6">
          <h3 className="text-white font-semibold mb-3">Today's Agenda</h3>
          <ul className="space-y-2 text-sm">
            {tasks.slice(0, 3).map(task => (
              <li key={task.id} className="flex items-center gap-2 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                {task.title}
              </li>
            ))}
          </ul>
        </Card>

        <Card variant="glass" className="p-6">
          <h3 className="text-white font-semibold mb-3">Weekly Insights</h3>
          <div className="space-y-2 text-sm">
            <p className="text-slate-300">
              <span className="text-teal-400 font-bold">+15%</span> productivity increase
            </p>
            <p className="text-slate-300">
              <span className="text-teal-400 font-bold">$850</span> saved this week
            </p>
            <p className="text-slate-300">
              <span className="text-teal-400 font-bold">{wellnessEntries.length}</span> day wellness streak
            </p>
          </div>
        </Card>

        {user?.plan === 'premium' ? (
          <Card variant="gradient" className="p-6 border-amber-500/30">
            <h3 className="text-amber-300 font-semibold mb-3">Premium Benefits</h3>
            <ul className="space-y-2 text-xs text-amber-200">
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Unlimited AI responses
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Unlimited cloud storage
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                No ads
              </li>
            </ul>
          </Card>
        ) : (
          <Card variant="gradient" className="p-6 border-amber-500/30">
            <h3 className="text-amber-300 font-semibold mb-3">Upgrade to Premium</h3>
            <p className="text-xs text-amber-200 mb-3">
              Unlock unlimited AI responses and advanced features
            </p>
            <button className="text-xs text-amber-400 hover:text-amber-300 transition-colors">
              Learn more →
            </button>
          </Card>
        )}
      </div>
    </div>
  );
}