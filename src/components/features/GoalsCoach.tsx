import React, { useState } from 'react';
import { Target, Plus, TrendingUp, Calendar, CheckCircle, Circle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Modal, ModalFooter } from '../ui/Modal';
import { useStore } from '../../store/useStore';

export function GoalsCoach() {
  const { goals, addGoal, updateGoal } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'personal',
    targetDate: '',
    actionPlan: [''],
  });

  const categories = ['personal', 'career', 'health', 'finance', 'learning'];

  const handleAddGoal = () => {
    if (newGoal.title) {
      addGoal({
        ...newGoal,
        progress: 0,
        status: 'active',
        actionPlan: newGoal.actionPlan.filter(item => item.trim() !== ''),
      });
      setNewGoal({
        title: '',
        description: '',
        category: 'personal',
        targetDate: '',
        actionPlan: [''],
      });
      setShowModal(false);
    }
  };

  const updateProgress = (id: string, progress: number) => {
    updateGoal(id, { 
      progress,
      status: progress >= 100 ? 'completed' : 'active'
    });
  };

  const addActionItem = () => {
    setNewGoal(prev => ({
      ...prev,
      actionPlan: [...prev.actionPlan, '']
    }));
  };

  const updateActionItem = (index: number, value: string) => {
    setNewGoal(prev => ({
      ...prev,
      actionPlan: prev.actionPlan.map((item, i) => i === index ? value : item)
    }));
  };

  const removeActionItem = (index: number) => {
    setNewGoal(prev => ({
      ...prev,
      actionPlan: prev.actionPlan.filter((_, i) => i !== index)
    }));
  };

  const activeGoals = goals.filter(g => g.status === 'active');
  const completedGoals = goals.filter(g => g.status === 'completed');

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Goals Coach</h1>
          <p className="text-slate-400">AI-powered goal setting and achievement tracking</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4" />
          New Goal
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="gradient" className="p-6 border-blue-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-400 text-sm font-medium">Active Goals</span>
            <Target className="w-4 h-4 text-blue-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">{activeGoals.length}</h2>
          <p className="text-xs text-blue-400 mt-2">In progress</p>
        </Card>

        <Card variant="gradient" className="p-6 border-green-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-400 text-sm font-medium">Completed</span>
            <CheckCircle className="w-4 h-4 text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">{completedGoals.length}</h2>
          <p className="text-xs text-green-400 mt-2">This year</p>
        </Card>

        <Card variant="gradient" className="p-6 border-teal-500/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-teal-400 text-sm font-medium">Avg Progress</span>
            <TrendingUp className="w-4 h-4 text-teal-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            {activeGoals.length > 0 
              ? Math.round(activeGoals.reduce((sum, g) => sum + g.progress, 0) / activeGoals.length)
              : 0}%
          </h2>
          <p className="text-xs text-teal-400 mt-2">Across all goals</p>
        </Card>
      </div>

      <div className="space-y-6">
        {activeGoals.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Active Goals</h2>
            <div className="space-y-4">
              {activeGoals.map(goal => (
                <Card key={goal.id} variant="gradient" className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-white">{goal.title}</h3>
                        <span className="px-2 py-1 rounded text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          {goal.category}
                        </span>
                      </div>
                      <p className="text-slate-400 mb-3">{goal.description}</p>
                      
                      {goal.targetDate && (
                        <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                          <Calendar className="w-4 h-4" />
                          <span>Target: {new Date(goal.targetDate).toLocaleDateString()}</span>
                        </div>
                      )}

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Progress</span>
                          <span className="text-teal-300 font-bold">{goal.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all"
                            style={{ width: `${goal.progress}%` }}
                          />
                        </div>
                        <div className="flex gap-2 mt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateProgress(goal.id, Math.max(0, goal.progress - 10))}
                          >
                            -10%
                          </Button>
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => updateProgress(goal.id, Math.min(100, goal.progress + 10))}
                          >
                            +10%
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {goal.actionPlan.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">Action Plan</h4>
                      <ul className="space-y-1">
                        {goal.actionPlan.map((action, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm text-slate-300">
                            <Circle className="w-3 h-3 text-teal-400" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}

        {completedGoals.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Completed Goals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completedGoals.map(goal => (
                <Card key={goal.id} variant="glass" className="p-4 opacity-75">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <h3 className="font-semibold text-white">{goal.title}</h3>
                  </div>
                  <p className="text-sm text-slate-400">{goal.description}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {goals.length === 0 && (
          <div className="text-center py-12">
            <Target className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-slate-400 mb-2">No goals yet</h3>
            <p className="text-slate-500 mb-6">Start by creating your first goal</p>
            <Button onClick={() => setShowModal(true)}>
              <Plus className="w-4 h-4" />
              Create Your First Goal
            </Button>
          </div>
        )}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create New Goal">
        <div className="space-y-4">
          <Input
            label="Goal Title"
            placeholder="What do you want to achieve?"
            value={newGoal.title}
            onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
          />

          <Textarea
            label="Description"
            placeholder="Describe your goal in detail..."
            value={newGoal.description}
            onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
              <select
                value={newGoal.category}
                onChange={(e) => setNewGoal(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-teal-500/50"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Target Date"
              type="date"
              value={newGoal.targetDate}
              onChange={(e) => setNewGoal(prev => ({ ...prev, targetDate: e.target.value }))}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-300">Action Plan</label>
              <Button size="sm" variant="outline" onClick={addActionItem}>
                <Plus className="w-3 h-3" />
                Add Step
              </Button>
            </div>
            <div className="space-y-2">
              {newGoal.actionPlan.map((action, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    placeholder={`Step ${index + 1}`}
                    value={action}
                    onChange={(e) => updateActionItem(index, e.target.value)}
                    className="flex-1"
                  />
                  {newGoal.actionPlan.length > 1 && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeActionItem(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      ×
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <ModalFooter>
          <Button variant="outline" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleAddGoal} disabled={!newGoal.title}>
            Create Goal
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}