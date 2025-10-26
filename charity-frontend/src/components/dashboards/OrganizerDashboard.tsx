'use client';

import React, { useState, useEffect } from 'react';
import { useContract } from '@/contexts/ContractContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatEther, formatAddress, getStatusColor, getStatusText } from '@/lib/utils';
import { Charity, CharityStatus } from '@/lib/contract';
import { 
  Plus, 
  Heart, 
  Users, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  Clock,
  TrendingUp,
  Eye,
  UserCheck,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

interface Donor {
  address: string;
  amount: string;
  charityId: number;
}

export const OrganizerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { 
    charities, 
    approvedCharities,
    registerCharity, 
    loading, 
    error, 
    refreshCharities,
    getTotalFundsPerCharity
  } = useContract();
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loadingDonors, setLoadingDonors] = useState(false);
  const [selectedCharityForDonors, setSelectedCharityForDonors] = useState<number | null>(null);
  const [donorHistory, setDonorHistory] = useState<{[key: number]: Donor[]}>({});

  // Filter charities created by current organizer
  const organizerCharities = charities.filter(
    charity => charity.organizer.toLowerCase() === user?.address.toLowerCase()
  );

  // Get total raised by organizer's charities
  const totalRaised = organizerCharities.reduce(
    (sum, charity) => sum + Number(formatEther(charity.totalRaised)), 
    0
  );

  // Get status counts
  const statusCounts = {
    pending: organizerCharities.filter(c => c.status === CharityStatus.Pending).length,
    approved: organizerCharities.filter(c => c.status === CharityStatus.Approved).length,
    rejected: organizerCharities.filter(c => c.status === CharityStatus.Rejected).length,
  };

  const handleCreateCharity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.description.trim()) return;

    try {
      setIsCreating(true);
      await registerCharity(formData.name, formData.description);
      setFormData({ name: '', description: '' });
      setShowCreateForm(false);
    } catch (error) {
      console.error('Failed to create charity:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const loadDonorHistory = async (charityId: number) => {
    try {
      setLoadingDonors(true);
      // This would typically fetch from contract events or a backend
      // For now, we'll simulate with mock data
      const mockDonors: Donor[] = [
        { address: '0x1234...5678', amount: '0.5', charityId },
        { address: '0x9876...5432', amount: '1.2', charityId },
        { address: '0xabcd...efgh', amount: '0.8', charityId },
      ];
      setDonorHistory(prev => ({ ...prev, [charityId]: mockDonors }));
    } catch (error) {
      console.error('Failed to load donor history:', error);
    } finally {
      setLoadingDonors(false);
    }
  };

  const getStatusIcon = (status: CharityStatus) => {
    switch (status) {
      case CharityStatus.Approved:
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case CharityStatus.Rejected:
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: CharityStatus) => {
    const baseClasses = "px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1";
    const statusClasses = getStatusColor(status);
    return `${baseClasses} ${statusClasses}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-charity rounded-2xl flex items-center justify-center shadow-lg glow">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gradient">
              Organizer Dashboard
            </h1>
            <p className="text-gray-300 text-lg">
              Manage your charity campaigns and track donations
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="glass-card hover-lift hover-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-400 text-sm font-medium">Total Raised</p>
                <p className="text-3xl font-bold text-white">{totalRaised.toFixed(4)} CELO</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift hover-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-400 text-sm font-medium">Approved</p>
                <p className="text-3xl font-bold text-white">{statusCounts.approved}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift hover-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-400 text-sm font-medium">Pending</p>
                <p className="text-3xl font-bold text-white">{statusCounts.pending}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card hover-lift hover-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-400 text-sm font-medium">Total Campaigns</p>
                <p className="text-3xl font-bold text-white">{organizerCharities.length}</p>
              </div>
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Charity Section */}
      <Card className="glass-card mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-purple-400">
            <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            Create New Charity Campaign
          </CardTitle>
          <CardDescription className="text-gray-300">
            Start a new charity campaign to help those in need
          </CardDescription>
        </CardHeader>

        {!showCreateForm ? (
          <CardContent>
            <Button
              onClick={() => setShowCreateForm(true)}
              variant="primary"
              size="lg"
              className="w-full"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create New Campaign
            </Button>
          </CardContent>
        ) : (
          <CardContent>
            <form onSubmit={handleCreateCharity} className="space-y-4">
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
                  onClick={() => setShowCreateForm(false)}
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

      {/* My Charities Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          My Charity Campaigns
        </h2>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : error ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-red-600 mb-4">Error loading charities: {error}</p>
              <Button onClick={refreshCharities} variant="outline">
                Retry
              </Button>
            </CardContent>
          </Card>
        ) : organizerCharities.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Campaigns Yet</h3>
              <p className="text-gray-500 mb-4">Create your first charity campaign to get started!</p>
              <Button onClick={() => setShowCreateForm(true)} variant="primary">
                <Plus className="w-4 h-4 mr-2" />
                Create Campaign
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {organizerCharities.map((charity) => (
              <Card key={charity.id.toString()} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                        {charity.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 mb-4">
                        {charity.description}
                      </CardDescription>
                    </div>
                    <div className={getStatusBadge(charity.status)}>
                      {getStatusIcon(charity.status)}
                      {getStatusText(charity.status)}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span>Total Raised</span>
                      </div>
                      <div className="text-lg font-semibold text-green-600">
                        {formatEther(charity.totalRaised)} CELO
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>Donors</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900">
                        {charity.status === CharityStatus.Approved ? 'Active' : 'Pending Approval'}
                      </div>
                    </div>

                    {charity.status === CharityStatus.Approved && (
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Recent Donors</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedCharityForDonors(Number(charity.id));
                              loadDonorHistory(Number(charity.id));
                            }}
                            loading={loadingDonors && selectedCharityForDonors === Number(charity.id)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View Donors
                          </Button>
                        </div>
                        <div className="space-y-2">
                          {donorHistory[Number(charity.id)] ? (
                            donorHistory[Number(charity.id)].slice(0, 3).map((donor, index) => (
                              <div key={index} className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">{formatAddress(donor.address)}</span>
                                <span className="font-medium text-green-600">{donor.amount} CELO</span>
                              </div>
                            ))
                          ) : (
                            <div className="text-sm text-gray-500 italic">
                              Click "View Donors" to load donor history
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>

                <CardFooter>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-charity h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${Math.min(100, (Number(formatEther(charity.totalRaised)) / 10) * 100)}%` 
                      }}
                    />
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
