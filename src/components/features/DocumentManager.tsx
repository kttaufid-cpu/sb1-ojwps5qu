import React, { useState } from 'react';
import { FileText, Plus, Trash2, Folder, Clock, Search, Upload } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import { Card, CardContent } from '../ui/Card';
import { Modal, ModalFooter } from '../ui/Modal';
import { useStore } from '../../store/useStore';

export function DocumentManager() {
  const { documents, addDocument, deleteDocument, user, setShowUpgradeModal } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [newDocument, setNewDocument] = useState({
    title: '',
    content: '',
    category: 'general',
  });

  const categories = ['general', 'goals', 'finance', 'health', 'legal', 'career', 'personal'];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalStorage = documents.reduce((sum, doc) => sum + doc.size, 0);
  const storageLimit = user?.plan === 'premium' ? Infinity : 100; // 100MB for free users
  const storagePercentage = user?.plan === 'premium' ? 0 : (totalStorage / storageLimit) * 100;

  const handleAddDocument = () => {
    if (user?.plan === 'free' && totalStorage >= storageLimit) {
      setShowUpgradeModal(true);
      return;
    }

    if (newDocument.title) {
      addDocument({
        ...newDocument,
        size: Math.floor(Math.random() * 50) + 5, // Simulate file size
      });
      setNewDocument({ title: '', content: '', category: 'general' });
      setShowModal(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'general': 'bg-slate-500/20 text-slate-300 border-slate-500/30',
      'goals': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      'finance': 'bg-green-500/20 text-green-300 border-green-500/30',
      'health': 'bg-red-500/20 text-red-300 border-red-500/30',
      'legal': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      'career': 'bg-teal-500/20 text-teal-300 border-teal-500/30',
      'personal': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    };
    return colors[category] || colors['general'];
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Document Manager</h1>
          <p className="text-slate-400">AI-organized cloud storage with unlimited capacity</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4" />
          New Document
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card variant="gradient" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Cloud Storage</h3>
            <Folder className="w-5 h-5 text-teal-400" />
          </div>
          <div className="space-y-3">
            {user?.plan === 'premium' ? (
              <div>
                <p className="text-2xl font-bold text-white">{(totalStorage / 1024).toFixed(1)} MB</p>
                <p className="text-xs text-teal-400">Unlimited storage</p>
              </div>
            ) : (
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">{(totalStorage).toFixed(1)} MB used</span>
                  <span className="text-slate-500">{storageLimit} MB</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      storagePercentage > 80 ? 'bg-red-500' : 'bg-gradient-to-r from-teal-500 to-cyan-500'
                    }`}
                    style={{ width: `${Math.min(storagePercentage, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400">Upgrade for unlimited storage</p>
              </div>
            )}
          </div>
        </Card>

        <Card variant="gradient" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Total Documents</h3>
            <FileText className="w-5 h-5 text-teal-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">{documents.length}</h2>
          <p className="text-xs text-teal-400">Automatically organized by AI</p>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all text-sm font-medium ${
              selectedCategory === null
                ? 'bg-teal-500 text-white'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all text-sm font-medium ${
                selectedCategory === cat
                  ? 'bg-teal-500 text-white'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredDocuments.length > 0 ? (
          filteredDocuments.map(doc => (
            <Card key={doc.id} variant="glass" className="p-4 hover:border-teal-500/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-slate-700/50">
                  <FileText className="w-5 h-5 text-teal-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-white truncate">{doc.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${getCategoryColor(doc.category)}`}>
                      {doc.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 mb-2 line-clamp-2">{doc.content}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(doc.updatedAt).toLocaleDateString()}
                    </span>
                    <span>{doc.size} KB</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteDocument(doc.id)}
                  className="text-slate-400 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-12 text-slate-500">
            <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-medium text-slate-400 mb-2">No documents found</h3>
            <p className="text-slate-500 mb-6">Create your first document to get started</p>
            <Button onClick={() => setShowModal(true)}>
              <Plus className="w-4 h-4" />
              Create Document
            </Button>
          </div>
        )}
      </div>

      <Card variant="glass" className="p-6 border-teal-500/30">
        <h3 className="font-semibold text-teal-300 mb-3">Smart Organization</h3>
        <ul className="text-sm text-slate-300 space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-teal-400 mt-1">•</span>
            <span>AI automatically categorizes new documents based on content</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-400 mt-1">•</span>
            <span>Encrypted cloud backup ensures your documents are always safe</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-400 mt-1">•</span>
            <span>Full-text search for instant document retrieval</span>
          </li>
        </ul>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create New Document">
        <div className="space-y-4">
          <Input
            label="Document Title"
            placeholder="Enter document title"
            value={newDocument.title}
            onChange={(e) => setNewDocument(prev => ({ ...prev, title: e.target.value }))}
          />

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <select
              value={newDocument.category}
              onChange={(e) => setNewDocument(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-teal-500/50"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <Textarea
            label="Content"
            placeholder="Enter document content..."
            value={newDocument.content}
            onChange={(e) => setNewDocument(prev => ({ ...prev, content: e.target.value }))}
            rows={6}
          />
        </div>

        <ModalFooter>
          <Button variant="outline" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleAddDocument} disabled={!newDocument.title}>
            Create Document
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}