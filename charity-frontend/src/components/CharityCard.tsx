'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useContract } from '@/contexts/ContractContext';
import { formatEther, formatAddress, getStatusColor, getStatusText } from '@/lib/utils';
import { Charity, CharityStatus } from '@/lib/contract';
import { Heart, Users, DollarSign, CheckCircle, XCircle, Clock } from 'lucide-react';

interface CharityCardProps {
  charity: Charity;
  isAdmin?: boolean;
}

export const CharityCard: React.FC<CharityCardProps> = ({ charity, isAdmin = false }) => {
  const { donateToCharity, approveCharity, rejectCharity, loading } = useContract();
  const [donationAmount, setDonationAmount] = useState('');
  const [isDonating, setIsDonating] = useState(false);

  const handleDonate = async () => {
    if (!donationAmount || isNaN(Number(donationAmount))) return;
    
    try {
      setIsDonating(true);
      await donateToCharity(Number(charity.id), donationAmount);
      setDonationAmount('');
    } catch (error) {
      console.error('Donation failed:', error);
    } finally {
      setIsDonating(false);
    }
  };

  const handleApprove = async () => {
    try {
      await approveCharity(Number(charity.id));
    } catch (error) {
      console.error('Approval failed:', error);
    }
  };

  const handleReject = async () => {
    try {
      await rejectCharity(Number(charity.id));
    } catch (error) {
      console.error('Rejection failed:', error);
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

  return (
    <Card className="hover:shadow-xl transition-all duration-300">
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
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(charity.status)} flex items-center gap-1`}>
            {getStatusIcon(charity.status)}
            {getStatusText(charity.status)}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="w-4 h-4" />
              <span>Organizer: {formatAddress(charity.organizer)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
              <DollarSign className="w-4 h-4" />
              <span>{formatEther(charity.totalRaised)} CELO</span>
            </div>
          </div>

          {charity.status === CharityStatus.Approved && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Amount in CELO"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  step="0.001"
                  min="0"
                />
                <Button
                  onClick={handleDonate}
                  disabled={!donationAmount || isDonating || loading}
                  loading={isDonating}
                  size="sm"
                >
                  <Heart className="w-4 h-4 mr-1" />
                  Donate
                </Button>
              </div>
            </div>
          )}

          {isAdmin && charity.status === CharityStatus.Pending && (
            <div className="flex gap-2">
              <Button
                onClick={handleApprove}
                disabled={loading}
                variant="secondary"
                size="sm"
                className="flex-1"
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Approve
              </Button>
              <Button
                onClick={handleReject}
                disabled={loading}
                variant="outline"
                size="sm"
                className="flex-1"
              >
                <XCircle className="w-4 h-4 mr-1" />
                Reject
              </Button>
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
  );
};

