'use client';

import React, { useState, useEffect } from 'react';
import { useContract } from '@/contexts/ContractContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatEther, formatAddress, getStatusColor, getStatusText } from '@/lib/utils';
import { Charity, CharityStatus } from '@/lib/contract';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Users, 
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Eye,
  RefreshCw,
  BarChart3,
  UserCheck
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { 
    charities, 
    approvedCharities,
    approveCharity, 
    rejectCharity, 
    loading, 
    error, 
    refreshCharities,
    getTotalFundsPerCharity
  } = useContract();
  
  const [processingCharity, setProcessingCharity] = useState<number | null>(null);
  const [donorHistory, setDonorHistory] = useState<{[key: number]: any[]}>({});
  const [loadingDonors, setLoadingDonors] = useState(false);
  const [selectedCharityForDonors, setSelectedCharityForDonors] = useState<number | null>(null);

  // Get pending charities for approval
  const pendingCharities = charities.filter(charity => charity.status === CharityStatus.Pending);
  
  // Get all charities with status counts
  const statusCounts = {
    pending: charities.filter(c => c.status === CharityStatus.Pending).length,
    approved: charities.filter(c => c.status === CharityStatus.Approved).length,
    rejected: charities.filter(c => c.status === CharityStatus.Rejected).length,
  };

  // Get total raised across all charities
  const totalRaised = charities.reduce(
    (sum, charity) => sum + Number(formatEther(charity.totalRaised)), 
    0
  );

  const handleApprove = async (charityId: number) => {
    try {
      setProcessingCharity(charityId);
      await approveCharity(charityId);
    } catch (error) {
      console.error('Failed to approve charity:', error);
    } finally {
      setProcessingCharity(null);
    }
  };

  const handleReject = async (charityId: number) => {
    try {
      setProcessingCharity(charityId);
      await rejectCharity(charityId);
    } catch (error) {
      console.error('Failed to reject charity:', error);
    } finally {
      setProcessingCharity(null);
    }
  };

  const loadDonorHistory = async (charityId: number) => {
    try {
      setLoadingDonors(true);
      setSelectedCharityForDonors(charityId);
      // This would typically fetch from contract events or a backend
      // For now, we'll simulate with mock data
      const mockDonors = [
        { address: '0x1234...5678', amount: '0.5', timestamp: '2024-01-15' },
        { address: '0x9876...5432', amount: '1.2', timestamp: '2024-01-14' },
        { address: '0xabcd...efgh', amount: '0.8', timestamp: '2024-01-13' },
        { address: '0x5678...9abc', amount: '2.1', timestamp: '2024-01-12' },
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
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gradient">
              Admin Dashboard
            </h1>
            <p className="text-gray-300 text-lg">
              Manage charity campaigns and platform oversight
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
                <p className="text-red-400 text-sm font-medium">Pending Review</p>
                <p className="text-3xl font-bold text-white">{statusCounts.pending}</p>
              </div>
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-400" />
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
                <p className="text-cyan-400 text-sm font-medium">Total Campaigns</p>
                <p className="text-3xl font-bold text-white">{charities.length}</p>
              </div>
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Approvals Section */}
      {pendingCharities.length > 0 && (
        <Card className="glass-card mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-red-400">
              <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              Pending Approvals ({pendingCharities.length})
            </CardTitle>
            <CardDescription className="text-gray-300">
              Review and approve or reject charity campaigns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingCharities.map((charity) => (
                <div key={charity.id.toString()} className="glass-card p-6 rounded-2xl hover-lift">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-3">
                        {charity.name}
                      </h3>
                      <p className="text-gray-300 mb-4">{charity.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span>Organizer: {formatAddress(charity.organizer)}</span>
                        <span>•</span>
                        <span>ID: #{charity.id.toString()}</span>
                      </div>
                    </div>
                    <div className={getStatusBadge(charity.status)}>
                      {getStatusIcon(charity.status)}
                      {getStatusText(charity.status)}
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <Button
                      onClick={() => handleApprove(Number(charity.id))}
                      disabled={processingCharity === Number(charity.id) || loading}
                      loading={processingCharity === Number(charity.id)}
                      className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30 hover:border-green-500/50 transition-all duration-300"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleReject(Number(charity.id))}
                      disabled={processingCharity === Number(charity.id) || loading}
                      loading={processingCharity === Number(charity.id)}
                      className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 hover:border-red-500/50 transition-all duration-300"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Donor Analytics Section */}
      <Card className="glass-card mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-cyan-400">
            <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            Donor Analytics
          </CardTitle>
          <CardDescription className="text-gray-300">
            Track donations and donor activity across all campaigns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-white">Top Donors</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 glass-effect rounded-xl hover-lift">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <UserCheck className="w-4 h-4 text-green-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-300">0x1234...5678</span>
                  </div>
                  <span className="text-sm font-semibold text-green-400">5.2 CELO</span>
                </div>
                <div className="flex items-center justify-between p-4 glass-effect rounded-xl hover-lift">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <UserCheck className="w-4 h-4 text-green-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-300">0x9876...5432</span>
                  </div>
                  <span className="text-sm font-semibold text-green-400">3.8 CELO</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-white">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                  <span className="text-gray-300 text-sm">New donation to "Help Children"</span>
                  <span className="text-green-400 font-medium text-sm">+1.5 CELO</span>
                </div>
                <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                  <span className="text-gray-300 text-sm">New donation to "Clean Water"</span>
                  <span className="text-green-400 font-medium text-sm">+0.8 CELO</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* All Charities Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gradient mb-8">
          All Charity Campaigns
        </h2>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="w-16 h-16 relative">
              <div className="absolute inset-0 bg-gradient-charity rounded-full animate-spin"></div>
              <div className="absolute inset-2 bg-black/20 rounded-full"></div>
              <div className="absolute inset-4 bg-gradient-charity rounded-full animate-pulse"></div>
            </div>
          </div>
        ) : error ? (
          <Card className="glass-card">
            <CardContent className="text-center py-12">
              <p className="text-red-400 mb-4">Error loading charities: {error}</p>
              <Button onClick={refreshCharities} className="glass-effect hover-lift">
                Retry
              </Button>
            </CardContent>
          </Card>
        ) : charities.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-6 relative">
                <div className="absolute inset-0 bg-gradient-charity rounded-2xl animate-pulse glow"></div>
                <div className="absolute inset-2 bg-black/20 rounded-xl"></div>
                <div className="absolute inset-4 bg-gradient-charity rounded-lg animate-bounce"></div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No Charities Yet</h3>
              <p className="text-gray-300">No charity campaigns have been created yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {charities.map((charity) => (
              <Card key={charity.id.toString()} className="glass-card hover-lift hover-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-bold text-white mb-2">
                        {charity.name}
                      </CardTitle>
                      <CardDescription className="text-gray-300 mb-2">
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
                      <span className="text-sm text-gray-400">Organizer:</span>
                      <span className="text-sm font-medium text-gray-300">{formatAddress(charity.organizer)}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Total Raised:</span>
                      <span className="text-sm font-semibold text-green-400">
                        {formatEther(charity.totalRaised)} CELO
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Campaign ID:</span>
                      <span className="text-sm font-mono text-gray-300">#{charity.id.toString()}</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <div className="w-full space-y-4">
                    <div className="w-full bg-gray-700/50 rounded-full h-2">
                      <div 
                        className="bg-gradient-charity h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${Math.min(100, (Number(formatEther(charity.totalRaised)) / 10) * 100)}%` 
                        }}
                      />
                    </div>
                    {charity.status === CharityStatus.Approved && (
                      <Button
                        onClick={() => loadDonorHistory(Number(charity.id))}
                        loading={loadingDonors && selectedCharityForDonors === Number(charity.id)}
                        className="w-full glass-effect hover-lift text-cyan-400 border-cyan-400/30 hover:border-cyan-400/50"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Donors
                      </Button>
                    )}
                    {donorHistory[Number(charity.id)] && selectedCharityForDonors === Number(charity.id) && (
                      <div className="mt-3 p-4 glass-effect rounded-xl">
                        <h4 className="font-semibold text-sm mb-3 text-white">Donor History</h4>
                        <div className="space-y-2">
                          {donorHistory[Number(charity.id)].map((donor, index) => (
                            <div key={index} className="flex items-center justify-between text-xs">
                              <span className="text-gray-300">{formatAddress(donor.address)}</span>
                              <span className="font-medium text-green-400">{donor.amount} CELO</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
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