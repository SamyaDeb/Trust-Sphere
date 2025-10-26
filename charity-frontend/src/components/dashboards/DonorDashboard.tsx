'use client';

import React, { useState, useEffect } from 'react';
import { useContract } from '@/contexts/ContractContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatEther, formatAddress, getStatusColor, getStatusText } from '@/lib/utils';
import { Charity, CharityStatus } from '@/lib/contract';
import { 
  Heart, 
  DollarSign, 
  Users, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  Gift,
  Star,
  Eye,
  History,
  Clock,
  ExternalLink
} from 'lucide-react';

export const DonorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { 
    approvedCharities, 
    userDonations, 
    donateToCharity, 
    loading, 
    error, 
    refreshCharities,
    refreshUserDonations,
    getTotalFundsPerCharity 
  } = useContract();
  
  const [donationAmount, setDonationAmount] = useState('');
  const [donatingTo, setDonatingTo] = useState<number | null>(null);
  const [isDonating, setIsDonating] = useState(false);
  const [donationHistory, setDonationHistory] = useState<any[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Get total raised across all approved charities
  const totalRaised = approvedCharities.reduce(
    (sum, charity) => sum + Number(formatEther(charity.totalRaised)), 
    0
  );

  const handleDonate = async (charityId: number) => {
    if (!donationAmount || Number(donationAmount) <= 0) {
      setErrorMessage('Please enter a valid donation amount');
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }

    try {
      setIsDonating(true);
      setDonatingTo(charityId);
      setErrorMessage('');
      setSuccessMessage('');
      
      await donateToCharity(charityId, donationAmount);
      
      // Success message
      setSuccessMessage(`Successfully donated ${donationAmount} CELO!`);
      
      // Add to donation history
      const newDonation = {
        charityId,
        charityName: approvedCharities.find(c => Number(c.id) === charityId)?.name || 'Unknown',
        amount: donationAmount,
        timestamp: new Date().toISOString(),
        transactionHash: '0x' + Math.random().toString(16).substr(2, 64) // Mock hash
      };
      setDonationHistory(prev => [newDonation, ...prev]);
      
      setDonationAmount('');
      setDonatingTo(null);
      
      // Clear success message after 5 seconds
      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (error: any) {
      console.error('Failed to donate:', error);
      setErrorMessage(error?.message || 'Failed to make donation. Please try again.');
      setTimeout(() => setErrorMessage(''), 5000);
    } finally {
      setIsDonating(false);
      setDonatingTo(null);
    }
  };

  const loadDonationHistory = async () => {
    try {
      await refreshUserDonations();
      setShowHistory(true);
    } catch (error) {
      console.error('Failed to load donation history:', error);
    }
  };

  // Convert userDonations to display format
  const displayDonations = userDonations.map(donation => ({
    charityId: Number(donation.charityId),
    charityName: approvedCharities.find(c => Number(c.id) === Number(donation.charityId))?.name || 'Unknown Charity',
    amount: formatEther(donation.amount),
    timestamp: new Date(donation.timestamp).toISOString(),
    transactionHash: donation.transactionHash
  }));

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
      {/* Error Message */}
      {errorMessage && (
        <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
          <div className="flex items-center gap-2 text-red-400">
            <XCircle className="w-5 h-5" />
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Success Message */}
      {successMessage && (
        <div className="mb-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
          <div className="flex items-center gap-2 text-green-400">
            <CheckCircle className="w-5 h-5" />
            <p>{successMessage}</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">
              Donor Dashboard
            </h1>
            <p className="text-gray-400 text-lg">
              Discover and support charity campaigns
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-400 text-sm font-medium">Active Campaigns</p>
                <p className="text-3xl font-bold text-white">{approvedCharities.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card">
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

        <Card className="card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-400 text-sm font-medium">Your Impact</p>
                <p className="text-3xl font-bold text-white">Ready to Help</p>
              </div>
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                <Gift className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Donation History Section */}
      <Card className="card mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-purple-400">
            <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <History className="w-5 h-5" />
            </div>
            Your Donation History
          </CardTitle>
          <CardDescription className="text-gray-300">
            Track your contributions and impact
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!showHistory ? (
            <div className="text-center py-8">
              <History className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">View Your Impact</h3>
              <p className="text-gray-500 mb-4">See all your donations and their impact</p>
              <Button onClick={loadDonationHistory} variant="primary">
                <History className="w-4 h-4 mr-2" />
                Load Donation History
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Your Donations</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowHistory(false)}
                >
                  Hide History
                </Button>
              </div>
              {displayDonations.length === 0 ? (
                <div className="text-center py-8">
                  <Gift className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">No donations yet. Start making a difference!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {displayDonations.map((donation, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-charity rounded-full flex items-center justify-center">
                          <Heart className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{donation.charityName}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(donation.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">{donation.amount} CELO</p>
                        <p className="text-xs text-gray-500">{donation.transactionHash}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Featured Charities Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Featured Charity Campaigns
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
        ) : approvedCharities.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Active Campaigns</h3>
              <p className="text-gray-500">No approved charity campaigns are currently available.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Only show approved charities to donors */}
            {approvedCharities.filter(charity => charity.status === CharityStatus.Approved).map((charity) => (
              <Card key={charity.id.toString()} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-bold text-gray-900 mb-2">
                        {charity.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600 mb-2">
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
                      <span className="text-sm text-gray-600">Organizer:</span>
                      <span className="text-sm font-medium">{formatAddress(charity.organizer)}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Total Raised:</span>
                      <span className="text-lg font-semibold text-green-600">
                        {formatEther(charity.totalRaised)} CELO
                      </span>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <label htmlFor={`amount-${charity.id}`} className="block text-sm font-medium text-gray-700 mb-2">
                        Donation Amount (CELO)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          id={`amount-${charity.id}`}
                          value={donationAmount}
                          onChange={(e) => setDonationAmount(e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="0.1"
                          min="0"
                          step="0.01"
                        />
                        <Button
                          onClick={() => handleDonate(Number(charity.id))}
                          disabled={!donationAmount || Number(donationAmount) <= 0 || isDonating || loading}
                          loading={isDonating && donatingTo === Number(charity.id)}
                          variant="primary"
                          size="sm"
                        >
                          <Heart className="w-4 h-4 mr-1" />
                          Donate
                        </Button>
                      </div>
                    </div>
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

      {/* How It Works Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            How It Works
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">1. Browse Campaigns</h3>
              <p className="text-sm text-gray-600">Explore verified charity campaigns and read their stories.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">2. Make a Donation</h3>
              <p className="text-sm text-gray-600">Choose an amount and donate directly to the cause you care about.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">3. Track Impact</h3>
              <p className="text-sm text-gray-600">See how your contribution helps make a difference in the world.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
