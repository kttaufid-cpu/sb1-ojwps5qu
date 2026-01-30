import React from 'react';
import { Crown, Sparkles, X, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { useStore } from '../store/useStore';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  trigger?: 'usage_limit' | 'premium_feature' | 'storage_limit';
}

export function UpgradeModal({ isOpen, onClose, trigger = 'premium_feature' }: UpgradeModalProps) {
  const { user, setUser } = useStore();

  const handleUpgrade = () => {
    if (user) {
      setUser({
        ...user,
        plan: 'premium',
        trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });
    }
    onClose();
  };

  const getTriggerContent = () => {
    switch (trigger) {
      case 'usage_limit':
        return {
          title: 'Daily AI Limit Reached',
          description: 'You\'ve used all 10 daily AI responses. Upgrade to Premium for unlimited access.',
        };
      case 'storage_limit':
        return {
          title: 'Storage Limit Reached',
          description: 'You\'ve reached your 100MB storage limit. Upgrade to Premium for unlimited cloud storage.',
        };
      default:
        return {
          title: 'Unlock Premium Features',
          description: 'Get the most out of MindPilot with unlimited AI responses and advanced features.',
        };
    }
  };

  const { title, description } = getTriggerContent();

  const premiumFeatures = [
    'Unlimited AI responses and conversations',
    'Unlimited cloud storage for documents',
    'Advanced automation workflows',
    'Priority customer support',
    'No advertisements',
    'Export data in multiple formats',
    'Advanced analytics and insights',
    'Custom AI personality settings',
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="text-center space-y-6">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto">
          <Crown className="w-8 h-8 text-white" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center justify-center gap-2">
            {title}
            <Sparkles className="w-5 h-5 text-amber-400" />
          </h2>
          <p className="text-slate-400">{description}</p>
        </div>

        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-lg p-6">
          <div className="text-center mb-4">
            <span className="text-3xl font-bold text-white">$9.99</span>
            <span className="text-slate-400">/month</span>
          </div>
          <p className="text-amber-300 font-semibold mb-4">Start with a 7-day free trial</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
            {premiumFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-300">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Maybe Later
          </Button>
          <Button onClick={handleUpgrade} className="flex-1">
            <Crown className="w-4 h-4" />
            Start Free Trial
          </Button>
        </div>

        <p className="text-xs text-slate-500">
          Cancel anytime. No commitment required.
        </p>
      </div>
    </Modal>
  );
}