import { User, Bell, Shield, Palette } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Settings() {
  const { user } = useStore();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage your account and preferences</p>
      </div>

      <div className="space-y-6 max-w-3xl">
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-6 h-6 text-teal-400" />
            <h2 className="text-xl font-bold text-white">Account Information</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full px-4 py-2 border border-slate-600/50 rounded-lg bg-slate-700/50 text-slate-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">User ID</label>
              <input
                type="text"
                value={user?.id || ''}
                disabled
                className="w-full px-4 py-2 border border-slate-600/50 rounded-lg bg-slate-700/50 text-slate-300 font-mono text-sm"
              />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-teal-400" />
            <h2 className="text-xl font-bold text-white">Notifications</h2>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Email Notifications</p>
                <p className="text-sm text-slate-400">Receive updates via email</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-teal-600 rounded accent-teal-500" />
            </label>
            <label className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Task Reminders</p>
                <p className="text-sm text-slate-400">Get reminded about upcoming tasks</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-teal-600 rounded accent-teal-500" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Automation Updates</p>
                <p className="text-sm text-slate-400">Notifications when automations run</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-teal-600 rounded accent-teal-500" defaultChecked />
            </label>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-teal-400" />
            <h2 className="text-xl font-bold text-white">Privacy & Security</h2>
          </div>
          <div className="space-y-4">
            <button className="w-full text-left px-4 py-3 border border-slate-600/50 rounded-lg hover:bg-slate-700/50 transition">
              <p className="font-medium text-white">Change Password</p>
              <p className="text-sm text-slate-400">Update your account password</p>
            </button>
            <button className="w-full text-left px-4 py-3 border border-slate-600/50 rounded-lg hover:bg-slate-700/50 transition">
              <p className="font-medium text-white">Two-Factor Authentication</p>
              <p className="text-sm text-slate-400">Add an extra layer of security</p>
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <Palette className="w-6 h-6 text-teal-400" />
            <h2 className="text-xl font-bold text-white">Appearance</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Theme</label>
              <select className="w-full px-4 py-2 border border-slate-600/50 rounded-lg bg-slate-700/50 text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none">
                <option>Light</option>
                <option>Dark</option>
                <option>System</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
