'use client';

import React, { useState, useEffect } from 'react';
import { useAccount, useChainId } from 'wagmi';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  Wifi, 
  WifiOff, 
  AlertTriangle, 
  CheckCircle, 
  RefreshCw,
  ExternalLink 
} from 'lucide-react';

export const NetworkStatus: React.FC = () => {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const [isOnline, setIsOnline] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isConnected) return null;

  const isCorrectNetwork = chainId === 44787; // Celo Alfajores testnet
  const hasIssues = !isOnline || !isCorrectNetwork;

  if (!hasIssues) return null;

  return (
    <Card className="glass-card border-yellow-500/30 bg-yellow-500/10 mb-4">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {!isOnline ? (
              <WifiOff className="w-5 h-5 text-red-400" />
            ) : !isCorrectNetwork ? (
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-400" />
            )}
            
            <div>
              <h3 className="font-semibold text-white">
                {!isOnline ? 'Network Connection Issue' : 'Wrong Network'}
              </h3>
              <p className="text-sm text-gray-300">
                {!isOnline 
                  ? 'Please check your internet connection'
                  : `Please switch to Celo Alfajores testnet (Chain ID: 44787)`
                }
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDetails(!showDetails)}
              className="text-yellow-400 border-yellow-400/30 hover:border-yellow-400/50"
            >
              {showDetails ? 'Hide' : 'Details'}
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.reload()}
              className="text-yellow-400 border-yellow-400/30 hover:border-yellow-400/50"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Retry
            </Button>
          </div>
        </div>

        {showDetails && (
          <div className="mt-4 p-3 glass-effect rounded-lg">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Internet Connection:</span>
                <span className={`font-medium ${isOnline ? 'text-green-400' : 'text-red-400'}`}>
                  {isOnline ? 'Connected' : 'Disconnected'}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Current Network:</span>
                <span className={`font-medium ${isCorrectNetwork ? 'text-green-400' : 'text-yellow-400'}`}>
                  {chainId ? `Chain ID: ${chainId}` : 'Unknown'}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Required Network:</span>
                <span className="font-medium text-gray-300">Celo Alfajores (44787)</span>
              </div>
            </div>
            
            {!isCorrectNetwork && (
              <div className="mt-3 p-2 bg-blue-500/10 rounded border border-blue-500/30">
                <p className="text-sm text-blue-300">
                  💡 <strong>How to switch networks:</strong>
                </p>
                <ol className="text-xs text-gray-300 mt-1 ml-4 list-decimal">
                  <li>Open your wallet (MetaMask, etc.)</li>
                  <li>Click on the network dropdown</li>
                  <li>Select "Celo Alfajores" or add it manually</li>
                  <li>If not available, add network with RPC: <code className="bg-gray-700 px-1 rounded">https://alfajores-forno.celo-testnet.org</code></li>
                </ol>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

