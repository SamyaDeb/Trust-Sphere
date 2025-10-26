import { useEffect, useState, useCallback } from 'react';
import { useAccount, useWatchContractEvent } from 'wagmi';
import { CONTRACT_CONFIG } from '@/lib/contract';
import { ethers } from 'ethers';

interface UserDonation {
  charityId: bigint;
  donor: string;
  amount: bigint;
  timestamp: number;
  transactionHash: string;
  blockNumber: number;
}

export const useUserDonations = () => {
  const { address, isConnected } = useAccount();
  const [donations, setDonations] = useState<UserDonation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Watch for donation events
  useWatchContractEvent({
    address: CONTRACT_CONFIG.address,
    abi: CONTRACT_CONFIG.abi,
    eventName: 'DonationMade',
    onLogs: (logs) => {
      console.log('New donation detected:', logs);
      // Check if the donation is from the current user
      const userDonations = logs.filter(log => 
        log.args.donor?.toLowerCase() === address?.toLowerCase()
      );
      
      if (userDonations.length > 0) {
        fetchUserDonations();
      }
    },
  });

  const fetchUserDonations = useCallback(async () => {
    if (!isConnected || !address) return;

    try {
      setLoading(true);
      setError(null);

      // This would typically fetch from contract events
      // For now, we'll simulate with mock data
      const mockDonations: UserDonation[] = [
        {
          charityId: BigInt(1),
          donor: address,
          amount: BigInt('500000000000000000'), // 0.5 CELO
          timestamp: Date.now() - 86400000, // 1 day ago
          transactionHash: '0x1234...5678',
          blockNumber: 12345678
        },
        {
          charityId: BigInt(2),
          donor: address,
          amount: BigInt('1200000000000000000'), // 1.2 CELO
          timestamp: Date.now() - 172800000, // 2 days ago
          transactionHash: '0x9876...5432',
          blockNumber: 12345679
        }
      ];

      setDonations(mockDonations);
    } catch (err) {
      console.error('Error fetching user donations:', err);
      setError('Failed to fetch user donations');
    } finally {
      setLoading(false);
    }
  }, [isConnected, address]);

  useEffect(() => {
    fetchUserDonations();
  }, [fetchUserDonations]);

  const getTotalDonated = useCallback(() => {
    return donations.reduce((total, donation) => total + donation.amount, BigInt(0));
  }, [donations]);

  const getDonationsByCharity = useCallback((charityId: number) => {
    return donations.filter(donation => Number(donation.charityId) === charityId);
  }, [donations]);

  return {
    donations,
    loading,
    error,
    refetch: fetchUserDonations,
    getTotalDonated,
    getDonationsByCharity
  };
};

