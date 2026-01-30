import React, { useState } from 'react';
import { Brain, Sparkles, CheckSquare, BarChart3, FileText, Heart, ArrowRight, Crown } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent } from './ui/Card';
import { useStore } from '../store/useStore';

const steps = [
  {
    id: 'welcome',
    title: 'Welcome to MindPilot AI',
    subtitle: 'Your intelligent life assistant',
  },
  {
    id: 'profile',
    title: 'Set up your profile',
    subtitle: 'Tell us a bit about yourself',
  },
  {
    id: 'focus',
    title: 'Choose your focus areas',
    subtitle: 'What would you like MindPilot to help you with?',
  },
  {
    id: 'plan',
    title: 'Choose your plan',
    subtitle: 'Start with a free trial or go premium',
  },
];

const focusAreas = [
  { id: 'tasks', label: 'Task Management', icon: CheckSquare, description: 'AI-powered task organization' },
  { id: 'finance', label: 'Personal Finance', icon: BarChart3, description: 'Smart expense tracking' },
  { id: 'documents', label: 'Document Management', icon: FileText, description: 'Unlimited cloud storage' },
  { id: 'wellness', label: 'Wellness & Health', icon: Heart, description: 'Personalized coaching' },
];

export function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState({ name: '', email: '' });
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const { setUser, setShowOnboarding } = useStore();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = (plan: 'free' | 'premium') => {
    const user = {
      id: Date.now().toString(),
      email: profile.email,
      plan,
      onboardingComplete: true,
      focusAreas: selectedAreas,
      trialEndsAt: plan === 'premium' ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) : undefined,
    };
    
    setUser(user);
    setShowOnboarding(false);
  };

  const toggleFocusArea = (areaId: string) => {
    setSelectedAreas(prev => 
      prev.includes(areaId) 
        ? prev.filter(id => id !== areaId)
        : [...prev, areaId]
    );
  };

  const renderStep = () => {
    const step = steps[currentStep];

    switch (step.id) {
      case 'welcome':
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto">
              <Brain className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-2">
                MindPilot AI <Sparkles className="w-6 h-6 text-amber-400" />
              </h1>
              <p className="text-slate-400 text-lg">Your all-in-one AI life assistant</p>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              {focusAreas.map(area => {
                const Icon = area.icon;
                return (
                  <Card key={area.id} variant="glass" className="p-4 text-center">
                    <Icon className="w-6 h-6 text-teal-400 mx-auto mb-2" />
                    <p className="text-sm text-white font-medium">{area.label}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <Input
              label="Your Name"
              placeholder="Enter your name"
              value={profile.name}
              onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              value={profile.email}
              onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>
        );

      case 'focus':
        return (
          <div className="space-y-4">
            <p className="text-slate-400 text-center">Select the areas where you'd like AI assistance:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {focusAreas.map(area => {
                const Icon = area.icon;
                const isSelected = selectedAreas.includes(area.id);
                return (
                  <Card
                    key={area.id}
                    variant={isSelected ? 'gradient' : 'glass'}
                    className={`p-4 cursor-pointer transition-all hover:border-teal-500/50 ${
                      isSelected ? 'border-teal-500/50 bg-teal-500/10' : ''
                    }`}
                    onClick={() => toggleFocusArea(area.id)}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className={`w-6 h-6 ${isSelected ? 'text-teal-400' : 'text-slate-400'}`} />
                      <div>
                        <h3 className="font-semibold text-white">{area.label}</h3>
                        <p className="text-sm text-slate-400">{area.description}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 'plan':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card variant="glass" className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">Free Plan</h3>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• Basic task management</li>
                    <li>• Limited AI responses (10/day)</li>
                    <li>• 100MB storage</li>
                    <li>• Basic wellness tracking</li>
                  </ul>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => handleComplete('free')}
                  >
                    Start Free
                  </Button>
                </div>
              </Card>

              <Card variant="gradient" className="p-6 border-amber-500/30">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-amber-400" />
                    <h3 className="text-xl font-bold text-white">Premium Plan</h3>
                  </div>
                  <div className="text-center">
                    <span className="text-3xl font-bold text-white">$9.99</span>
                    <span className="text-slate-400">/month</span>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• Unlimited AI responses</li>
                    <li>• Unlimited cloud storage</li>
                    <li>• Advanced automations</li>
                    <li>• Priority support</li>
                    <li>• No ads</li>
                  </ul>
                  <Button 
                    variant="primary" 
                    className="w-full"
                    onClick={() => handleComplete('premium')}
                  >
                    Start 7-Day Free Trial
                  </Button>
                  <p className="text-xs text-slate-400 text-center">
                    Cancel anytime. No commitment.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card variant="glass" className="p-8">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">{steps[currentStep].title}</h2>
              <span className="text-sm text-slate-400">
                {currentStep + 1} of {steps.length}
              </span>
            </div>
            <p className="text-slate-400">{steps[currentStep].subtitle}</p>
            
            {/* Progress bar */}
            <div className="w-full bg-slate-700/50 rounded-full h-2 mt-4">
              <div 
                className="bg-gradient-to-r from-teal-500 to-cyan-500 h-2 rounded-full transition-all"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {renderStep()}

          {steps[currentStep].id !== 'plan' && (
            <div className="flex justify-between mt-8">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={currentStep === 0}
              >
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={
                  (steps[currentStep].id === 'profile' && (!profile.name || !profile.email)) ||
                  (steps[currentStep].id === 'focus' && selectedAreas.length === 0)
                }
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}