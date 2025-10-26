'use client';

import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export const ConnectWallet: React.FC = () => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 max-w-md mx-auto shadow-lg">
      <div className="text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
          <p className="text-gray-400">
            Connect your Web3 wallet to start supporting charities
          </p>
        </div>
        
        <div className="flex justify-center">
          <ConnectButton 
            chainStatus="none"
            accountStatus="full"
            showBalance={true}
          />
        </div>
        
        <p className="text-xs text-gray-500 mt-6">
          Supported wallets: MetaMask, WalletConnect, Coinbase Wallet, and more
        </p>
      </div>
    </div>
  );
};