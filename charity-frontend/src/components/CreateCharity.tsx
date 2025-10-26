'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useContract } from '@/contexts/ContractContext';
import { Plus, Heart } from 'lucide-react';

export const CreateCharity: React.FC = () => {
  const { registerAsOrganizer, registerCharity, isOrganizer, loading } = useContract();
  const [isCreating, setIsCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  const handleRegisterAsOrganizer = async () => {
    try {
      await registerAsOrganizer();
    } catch (error) {
      console.error('Failed to register as organizer:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.description.trim()) return;

    try {
      setIsCreating(true);
      await registerCharity(formData.name, formData.description);
      setFormData({ name: '', description: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Failed to create charity:', error);
    } finally {
      setIsCreating(false);
    }
  };

  if (!isOrganizer) {
    return (
      <Card variant="gradient" className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-white text-center">Become an Organizer</CardTitle>
          <CardDescription className="text-white/80 text-center">
            Register as an organizer to create charity campaigns
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button
            onClick={handleRegisterAsOrganizer}
            disabled={loading}
            loading={loading}
            variant="secondary"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            <Plus className="w-4 h-4 mr-2" />
            Register as Organizer
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-purple-600" />
          Create New Charity Campaign
        </CardTitle>
        <CardDescription>
          Start a new charity campaign to help those in need
        </CardDescription>
      </CardHeader>

      {!showForm ? (
        <CardContent className="text-center">
          <Button
            onClick={() => setShowForm(true)}
            variant="primary"
            size="lg"
            className="w-full"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Charity Campaign
          </Button>
        </CardContent>
      ) : (
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Charity Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter charity name"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Describe your charity campaign"
                rows={4}
                required
              />
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={!formData.name.trim() || !formData.description.trim() || isCreating || loading}
                loading={isCreating || loading}
                variant="primary"
                className="flex-1"
              >
                <Heart className="w-4 h-4 mr-2" />
                Create Campaign
              </Button>
              <Button
                type="button"
                onClick={() => setShowForm(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      )}
    </Card>
  );
};

