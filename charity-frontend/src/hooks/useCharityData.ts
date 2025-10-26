import { useEffect, useState, useCallback } from 'react';
import { useAccount, useReadContract, useWatchContractEvent } from 'wagmi';
import { CONTRACT_CONFIG, Charity, CharityStatus } from '@/lib/contract';
import { ethers } from 'ethers';

export const useCharityData = () => {
  const { address, isConnected } = useAccount();
  const [charities, setCharities] = useState<Charity[]>([]);
  const [approvedCharities, setApprovedCharities] = useState<Charity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch charity count with error handling
  const { data: charityCount, refetch: refetchCount, error: countError } = useReadContract({
    address: CONTRACT_CONFIG.address,
    abi: CONTRACT_CONFIG.abi,
    functionName: 'charityCount',
    query: {
      enabled: isConnected,
      refetchInterval: 10000,
      retry: 3,
      retryDelay: 1000,
    },
  });

  // Handle contract read errors
  useEffect(() => {
    if (countError) {
      console.warn('Contract read error:', countError);
      setError('Unable to connect to contract. Using demo data.');
    }
  }, [countError]);

  // Watch for contract events (disabled temporarily to prevent fetch errors)
  // useWatchContractEvent({
  //   address: CONTRACT_CONFIG.address,
  //   abi: CONTRACT_CONFIG.abi,
  //   eventName: 'CharityRegistered',
  //   onLogs: () => {
  //     console.log('New charity registered, refetching...');
  //     fetchCharities();
  //   },
  // });

  // useWatchContractEvent({
  //   address: CONTRACT_CONFIG.address,
  //   abi: CONTRACT_CONFIG.abi,
  //   eventName: 'CharityApproved',
  //   onLogs: () => {
  //     console.log('Charity approved, refetching...');
  //     fetchCharities();
  //   },
  // });

  // useWatchContractEvent({
  //   address: CONTRACT_CONFIG.address,
  //   abi: CONTRACT_CONFIG.abi,
  //   eventName: 'CharityRejected',
  //   onLogs: () => {
  //     console.log('Charity rejected, refetching...');
  //     fetchCharities();
  //   },
  // });

  // useWatchContractEvent({
  //   address: CONTRACT_CONFIG.address,
  //   abi: CONTRACT_CONFIG.abi,
  //   eventName: 'DonationMade',
  //   onLogs: () => {
  //     console.log('New donation made, refetching...');
  //     fetchCharities();
  //   },
  // });

  const fetchCharities = useCallback(async () => {
    if (!isConnected || !charityCount) return;

    try {
      setLoading(true);
      setError(null);

      // This would typically use a provider to fetch contract data
      // For now, we'll simulate with mock data
      const mockCharities: Charity[] = [
        {
          id: BigInt(1),
          name: 'Help Children Foundation',
          description: 'Supporting children in need with education and healthcare',
          organizer: '0x1234...5678',
          totalRaised: BigInt('2500000000000000000'), // 2.5 CELO
          status: CharityStatus.Approved
        },
        {
          id: BigInt(2),
          name: 'Clean Water Initiative',
          description: 'Providing clean water access to communities',
          organizer: '0x9876...5432',
          totalRaised: BigInt('1800000000000000000'), // 1.8 CELO
          status: CharityStatus.Approved
        },
        {
          id: BigInt(3),
          name: 'Environmental Protection',
          description: 'Protecting our environment for future generations',
          organizer: '0xabcd...efgh',
          totalRaised: BigInt('0'),
          status: CharityStatus.Pending
        }
      ];

      setCharities(mockCharities);
      
      // Filter approved charities
      const approved = mockCharities.filter(charity => charity.status === CharityStatus.Approved);
      setApprovedCharities(approved);
    } catch (err) {
      console.error('Error fetching charities:', err);
      setError('Failed to fetch charities');
    } finally {
      setLoading(false);
    }
  }, [isConnected, charityCount]);

  useEffect(() => {
    fetchCharities();
  }, [fetchCharities]);

  const getTotalFundsPerCharity = useCallback(async (charityId: number): Promise<string> => {
    try {
      const charity = charities.find(c => Number(c.id) === charityId);
      if (!charity) throw new Error('Charity not found');
      return ethers.formatEther(charity.totalRaised);
    } catch (err) {
      console.error('Error getting total funds:', err);
      throw new Error('Failed to get total funds');
    }
  }, [charities]);

  return {
    charities,
    approvedCharities,
    loading,
    error,
    refetch: fetchCharities,
    getTotalFundsPerCharity
  };
};
