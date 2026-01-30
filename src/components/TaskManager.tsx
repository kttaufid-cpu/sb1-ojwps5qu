import { useState } from 'react';
import { CheckSquare, Plus, Trash2, Clock, AlertCircle, MapPin, Tag } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'completed';
  location?: string;
  dueDate?: string;
  tags?: string[];
  isAiGenerated?: boolean;
}

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Review Q1 goals', priority: 'high', status: 'pending', isAiGenerated: true, dueDate: '2026-02-15' },
    { id: '2', title: 'Schedule dental appointment', priority: 'medium', status: 'pending', location: 'Downtown', isAiGenerated: true },
    { id: '3', title: 'Prepare presentation', priority: 'high', status: 'in_progress', dueDate: '2026-02-05' },
  ]);
  const [newTask, setNewTask] = useState('');

  const priorityColors = {
    low: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    high: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    urgent: 'bg-red-500/20 text-red-300 border-red-500/30',
  };

  const statusColors = {
    pending: 'bg-slate-500/20 text-slate-300',
    in_progress: 'bg-teal-500/20 text-teal-300',
    completed: 'bg-green-500/20 text-green-300',
  };

  const columns = {
    pending: tasks.filter(t => t.status === 'pending'),
    in_progress: tasks.filter(t => t.status === 'in_progress'),
    completed: tasks.filter(t => t.status === 'completed'),
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now().toString(),
        title: newTask,
        priority: 'medium',
        status: 'pending',
      }]);
      setNewTask('');
    }
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const updateTaskStatus = (id: string, newStatus: Task['status']) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const TaskCard = ({ task }: { task: Task }) => (
    <div className={`p-4 rounded-lg border backdrop-blur-sm transition-all hover:shadow-lg ${
      task.status === 'completed'
        ? 'bg-slate-800/50 border-slate-700/50 opacity-75'
        : 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/50 hover:border-teal-500/50'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <input
            type="checkbox"
            checked={task.status === 'completed'}
            onChange={(e) => updateTaskStatus(task.id, e.target.checked ? 'completed' : 'pending')}
            className="mt-1 w-5 h-5 rounded cursor-pointer accent-teal-500"
          />
          <div className="flex-1">
            <h3 className={`font-semibold ${task.status === 'completed' ? 'line-through text-slate-500' : 'text-white'}`}>
              {task.title}
            </h3>
            {task.isAiGenerated && (
              <p className="text-xs text-teal-400 mt-1">AI Generated</p>
            )}
          </div>
        </div>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-slate-400 hover:text-red-400 transition-colors p-1"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex gap-2 flex-wrap">
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${priorityColors[task.priority]}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
        </div>

        {(task.location || task.dueDate) && (
          <div className="space-y-1 text-xs text-slate-400">
            {task.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3" />
                <span>{task.location}</span>
              </div>
            )}
            {task.dueDate && (
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3" />
                <span>{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">AI Task Manager</h1>
        <p className="text-slate-400">Auto-generated tasks with smart prioritization and location-based reminders</p>
      </div>

      <div className="flex gap-3 bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 backdrop-blur-sm">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..."
          className="flex-1 bg-slate-700/50 border border-slate-600/50 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 focus:bg-slate-700"
        />
        <button
          onClick={addTask}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white rounded-lg font-medium transition-all"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(columns).map(([status, statusTasks]) => (
          <div key={status} className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white capitalize">{status.replace('_', ' ')}</h2>
              <span className="text-sm text-slate-400 bg-slate-800/50 px-2 py-1 rounded">
                {statusTasks.length}
              </span>
            </div>
            <div className="space-y-3 min-h-96">
              {statusTasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
              {statusTasks.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  <CheckSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No tasks</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 rounded-lg border border-teal-500/30 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 backdrop-blur-sm">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-teal-300 mb-1">Smart Task Generation</h3>
            <p className="text-sm text-slate-300">MindPilot analyzes your habits and automatically generates tasks with optimal priority levels and timing.</p>
          </div>
        </div>
      </div>
    </div>
  );
}