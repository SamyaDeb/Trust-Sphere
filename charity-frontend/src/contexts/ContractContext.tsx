'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { ethers } from 'ethers';
import { useAccount, useChainId, useReadContract, useWatchContractEvent } from 'wagmi';
import { CONTRACT_CONFIG, Charity, CharityStatus } from '@/lib/contract';
import { useCharityData } from '@/hooks/useCharityData';
import { useUserDonations } from '@/hooks/useUserDonations';

interface Donation {
  charityId: bigint;
  donor: string;
  amount: bigint;
  timestamp: number;
  transactionHash: string;
}

interface ContractContextType {
  contract: ethers.Contract | null;
  provider: ethers.Provider | null;
  signer: ethers.Signer | null;
  isConnected: boolean;
  isOrganizer: boolean;
  charities: Charity[];
  approvedCharities: Charity[];
  userDonations: Donation[];
  loading: boolean;
  error: string | null;
  
  // Contract functions
  registerAsOrganizer: () => Promise<void>;
  registerCharity: (name: string, description: string) => Promise<void>;
  donateToCharity: (charityId: number, amount: string) => Promise<void>;
  approveCharity: (charityId: number) => Promise<void>;
  rejectCharity: (charityId: number) => Promise<void>;
  refreshCharities: () => Promise<void>;
  refreshUserDonations: () => Promise<void>;
  getTotalFundsPerCharity: (charityId: number) => Promise<string>;
}

const ContractContext = createContext<ContractContextType | undefined>(undefined);

export const useContract = () => {
  const context = useContext(ContractContext);
  if (context === undefined) {
    throw new Error('useContract must be used within a ContractProvider');
  }
  return context;
};

interface ContractProviderProps {
  children: React.ReactNode;
}

export const ContractProvider: React.FC<ContractProviderProps> = ({ children }) => {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  
  const [contract, setContract] = useState<ethers.Contract | null>(null);
  const [provider, setProvider] = useState<ethers.Provider | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [isOrganizer, setIsOrganizer] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Use custom hooks for data fetching
  const {
    charities,
    approvedCharities,
    loading: charityLoading,
    error: charityError,
    refetch: refetchCharities,
    getTotalFundsPerCharity
  } = useCharityData();

  const {
    donations: userDonations,
    loading: donationLoading,
    error: donationError,
    refetch: refreshUserDonations,
    getTotalDonated,
    getDonationsByCharity
  } = useUserDonations();

  // Wagmi hooks for real-time data fetching (with error handling)
  const { data: charityCount, refetch: refetchCharityCount, error: charityCountError } = useReadContract({
    address: CONTRACT_CONFIG.address,
    abi: CONTRACT_CONFIG.abi,
    functionName: 'charityCount',
    query: {
      enabled: isConnected,
      refetchInterval: 10000, // Refetch every 10 seconds
      retry: 3,
      retryDelay: 1000,
    },
  });

  const { data: isUserOrganizer, refetch: refetchOrganizerStatus, error: organizerError } = useReadContract({
    address: CONTRACT_CONFIG.address,
    abi: CONTRACT_CONFIG.abi,
    functionName: 'organizers',
    args: address ? [address] : undefined,
    query: {
      enabled: isConnected && !!address,
      refetchInterval: 10000,
      retry: 3,
      retryDelay: 1000,
    },
  });

  // Handle wagmi errors
  useEffect(() => {
    if (charityCountError || organizerError) {
      console.warn('Wagmi contract read errors:', { charityCountError, organizerError });
    }
  }, [charityCountError, organizerError]);

  // Watch for contract events for real-time updates (disabled temporarily to prevent fetch errors)
  // useWatchContractEvent({
  //   address: CONTRACT_CONFIG.address,
  //   abi: CONTRACT_CONFIG.abi,
  //   eventName: 'CharityRegistered',
  //   onLogs: (logs) => {
  //     console.log('New charity registered:', logs);
  //     refetchCharities();
  //   },
  // });

  // useWatchContractEvent({
  //   address: CONTRACT_CONFIG.address,
  //   abi: CONTRACT_CONFIG.abi,
  //   eventName: 'CharityApproved',
  //   onLogs: (logs) => {
  //     console.log('Charity approved:', logs);
  //     refetchCharities();
  //   },
  // });

  // useWatchContractEvent({
  //   address: CONTRACT_CONFIG.address,
  //   abi: CONTRACT_CONFIG.abi,
  //   eventName: 'CharityRejected',
  //   onLogs: (logs) => {
  //     console.log('Charity rejected:', logs);
  //     refetchCharities();
  //   },
  // });

  // useWatchContractEvent({
  //   address: CONTRACT_CONFIG.address,
  //   abi: CONTRACT_CONFIG.abi,
  //   eventName: 'DonationMade',
  //   onLogs: (logs) => {
  //     console.log('New donation made:', logs);
  //     refetchCharities();
  //     refreshUserDonations();
  //   },
  // });

  // Initialize contract connection
  useEffect(() => {
    const initializeContract = async () => {
      if (!isConnected || !address) {
        setContract(null);
        setProvider(null);
        setSigner(null);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Get provider from window.ethereum
        if (typeof window !== 'undefined' && window.ethereum) {
          const provider = new ethers.BrowserProvider(window.ethereum);
          
          // Test the connection first
          try {
            await provider.getNetwork();
          } catch (networkError) {
            console.warn('Network connection issue:', networkError);
            setError('Network connection failed. Please check your internet connection and try again.');
            return;
          }
          
          const signer = await provider.getSigner();
          
          const contract = new ethers.Contract(
            CONTRACT_CONFIG.address,
            CONTRACT_CONFIG.abi,
            signer
          );

          setProvider(provider);
          setSigner(signer);
          setContract(contract);
        } else {
          setError('No wallet detected. Please install MetaMask or another Web3 wallet.');
        }
      } catch (err) {
        console.error('Error initializing contract:', err);
        if (err instanceof Error) {
          if (err.message.includes('fetch')) {
            setError('Network error: Unable to connect to blockchain. Please check your internet connection.');
          } else if (err.message.includes('user rejected')) {
            setError('Transaction rejected by user.');
          } else {
            setError(`Failed to connect to contract: ${err.message}`);
          }
        } else {
          setError('Failed to connect to contract');
        }
      } finally {
        setLoading(false);
      }
    };

    initializeContract();
  }, [isConnected, address, chainId]);

  // Update organizer status when wagmi data changes
  useEffect(() => {
    if (isUserOrganizer !== undefined) {
      setIsOrganizer(isUserOrganizer);
    }
  }, [isUserOrganizer]);

  const registerAsOrganizer = async () => {
    if (!contract) throw new Error('Contract not connected');
    
    try {
      setLoading(true);
      const tx = await contract.registerAsOrganizer();
      await tx.wait();
      setIsOrganizer(true);
    } catch (err) {
      console.error('Error registering as organizer:', err);
      throw new Error('Failed to register as organizer');
    } finally {
      setLoading(false);
    }
  };

  const registerCharity = async (name: string, description: string) => {
    if (!contract) throw new Error('Contract not connected');
    
    try {
      setLoading(true);
      const tx = await contract.registerCharity(name, description);
      await tx.wait();
      await refetchCharities();
    } catch (err) {
      console.error('Error registering charity:', err);
      throw new Error('Failed to register charity');
    } finally {
      setLoading(false);
    }
  };

  const donateToCharity = async (charityId: number, amount: string) => {
    if (!contract) throw new Error('Contract not connected');
    
    try {
      setLoading(true);
      const tx = await contract.donateToCharity(charityId, {
        value: ethers.parseEther(amount)
      });
      await tx.wait();
      await refetchCharities();
    } catch (err: any) {
      console.error('Error donating to charity:', err);
      
      // Check for specific error messages
      if (err?.message?.includes('Charity not approved') || err?.reason === 'Charity not approved') {
        throw new Error('This charity has not been approved yet. Please wait for admin approval before donating.');
      }
      
      if (err?.message?.includes('Donation must be greater than zero')) {
        throw new Error('Donation amount must be greater than zero.');
      }
      
      if (err?.code === 'ACTION_REJECTED' || err?.message?.includes('User denied')) {
        throw new Error('Transaction was cancelled by user.');
      }
      
      // Generic error message
      throw new Error('Failed to donate to charity. Please make sure the charity is approved and you have sufficient funds.');
    } finally {
      setLoading(false);
    }
  };

  const approveCharity = async (charityId: number) => {
    if (!contract) throw new Error('Contract not connected');
    
    try {
      setLoading(true);
      const tx = await contract.approveCharity(charityId);
      await tx.wait();
      await refetchCharities();
    } catch (err) {
      console.error('Error approving charity:', err);
      throw new Error('Failed to approve charity');
    } finally {
      setLoading(false);
    }
  };

  const rejectCharity = async (charityId: number) => {
    if (!contract) throw new Error('Contract not connected');
    
    try {
      setLoading(true);
      const tx = await contract.rejectCharity(charityId);
      await tx.wait();
      await refetchCharities();
    } catch (err) {
      console.error('Error rejecting charity:', err);
      throw new Error('Failed to reject charity');
    } finally {
      setLoading(false);
    }
  };

  // Combine loading states
  const combinedLoading = loading || charityLoading || donationLoading;
  const combinedError = error || charityError || donationError;

  const value: ContractContextType = {
    contract,
    provider,
    signer,
    isConnected,
    isOrganizer,
    charities,
    approvedCharities,
    userDonations,
    loading: combinedLoading,
    error: combinedError,
    registerAsOrganizer,
    registerCharity,
    donateToCharity,
    approveCharity,
    rejectCharity,
    refreshCharities: refetchCharities,
    refreshUserDonations,
    getTotalFundsPerCharity,
  };

  return (
    <ContractContext.Provider value={value}>
      {children}
    </ContractContext.Provider>
  );
};