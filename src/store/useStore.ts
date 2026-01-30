import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  plan: 'free' | 'premium';
  onboardingComplete: boolean;
  focusAreas: string[];
  trialEndsAt?: Date;
}

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'completed';
  dueDate?: string;
  location?: string;
  tags?: string[];
  isAiGenerated?: boolean;
  createdAt: string;
}

interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  date: string;
  isAutoCategorized?: boolean;
}

interface Document {
  id: string;
  title: string;
  content: string;
  category: string;
  size: number;
  createdAt: string;
  updatedAt: string;
}

interface WellnessEntry {
  id: string;
  date: string;
  mood: 'excellent' | 'good' | 'neutral' | 'poor' | 'terrible';
  energyLevel: number;
  notes: string;
  activities: string[];
}

interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  progress: number;
  targetDate?: string;
  actionPlan: string[];
  status: 'active' | 'completed' | 'archived';
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  
  // App state
  currentView: string;
  showUpgradeModal: boolean;
  showOnboarding: boolean;
  
  // Data
  tasks: Task[];
  transactions: Transaction[];
  documents: Document[];
  wellnessEntries: WellnessEntry[];
  goals: Goal[];
  chatMessages: ChatMessage[];
  
  // Actions
  setUser: (user: User) => void;
  setCurrentView: (view: string) => void;
  setShowUpgradeModal: (show: boolean) => void;
  setShowOnboarding: (show: boolean) => void;
  
  // Task actions
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  
  // Finance actions
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  
  // Document actions
  addDocument: (document: Omit<Document, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  
  // Wellness actions
  addWellnessEntry: (entry: Omit<WellnessEntry, 'id'>) => void;
  
  // Goals actions
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  
  // Chat actions
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearChat: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      currentView: 'dashboard',
      showUpgradeModal: false,
      showOnboarding: true,
      tasks: [
        {
          id: '1',
          title: 'Review Q1 goals',
          priority: 'high',
          status: 'pending',
          isAiGenerated: true,
          dueDate: '2026-02-15',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Schedule dental appointment',
          priority: 'medium',
          status: 'pending',
          location: 'Downtown',
          isAiGenerated: true,
          createdAt: new Date().toISOString(),
        },
      ],
      transactions: [
        {
          id: '1',
          description: 'Coffee',
          amount: 4.50,
          category: 'Dining',
          type: 'expense',
          date: '2026-01-29',
          isAutoCategorized: true,
        },
        {
          id: '2',
          description: 'Salary',
          amount: 3500,
          category: 'Income',
          type: 'income',
          date: '2026-01-28',
        },
      ],
      documents: [
        {
          id: '1',
          title: 'Annual Goals 2026',
          content: 'Q1: Fitness, career growth, and financial planning',
          category: 'Goals',
          size: 12,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      wellnessEntries: [
        {
          id: '1',
          date: '2026-01-29',
          mood: 'good',
          energyLevel: 8,
          notes: 'Great workout today',
          activities: ['exercise', 'meditation'],
        },
      ],
      goals: [
        {
          id: '1',
          title: 'Run 5K',
          description: 'Complete a 5K run without stopping',
          category: 'Fitness',
          progress: 65,
          targetDate: '2026-03-01',
          actionPlan: ['Run 3x per week', 'Increase distance gradually'],
          status: 'active',
        },
      ],
      chatMessages: [],
      
      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setCurrentView: (view) => set({ currentView: view }),
      setShowUpgradeModal: (show) => set({ showUpgradeModal: show }),
      setShowOnboarding: (show) => set({ showOnboarding: show }),
      
      // Task actions
      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, {
          ...task,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        }]
      })),
      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map(task => 
          task.id === id ? { ...task, ...updates } : task
        )
      })),
      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(task => task.id !== id)
      })),
      
      // Finance actions
      addTransaction: (transaction) => set((state) => ({
        transactions: [...state.transactions, {
          ...transaction,
          id: Date.now().toString(),
        }]
      })),
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(t => t.id !== id)
      })),
      
      // Document actions
      addDocument: (document) => set((state) => ({
        documents: [...state.documents, {
          ...document,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }]
      })),
      updateDocument: (id, updates) => set((state) => ({
        documents: state.documents.map(doc => 
          doc.id === id ? { ...doc, ...updates, updatedAt: new Date().toISOString() } : doc
        )
      })),
      deleteDocument: (id) => set((state) => ({
        documents: state.documents.filter(doc => doc.id !== id)
      })),
      
      // Wellness actions
      addWellnessEntry: (entry) => set((state) => ({
        wellnessEntries: [...state.wellnessEntries, {
          ...entry,
          id: Date.now().toString(),
        }]
      })),
      
      // Goals actions
      addGoal: (goal) => set((state) => ({
        goals: [...state.goals, {
          ...goal,
          id: Date.now().toString(),
        }]
      })),
      updateGoal: (id, updates) => set((state) => ({
        goals: state.goals.map(goal => 
          goal.id === id ? { ...goal, ...updates } : goal
        )
      })),
      
      // Chat actions
      addChatMessage: (message) => set((state) => ({
        chatMessages: [...state.chatMessages, {
          ...message,
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
        }]
      })),
      clearChat: () => set({ chatMessages: [] }),
    }),
    {
      name: 'mindpilot-storage',
      partialize: (state) => ({
        user: state.user,
        tasks: state.tasks,
        transactions: state.transactions,
        documents: state.documents,
        wellnessEntries: state.wellnessEntries,
        goals: state.goals,
        chatMessages: state.chatMessages,
      }),
    }
  )
);