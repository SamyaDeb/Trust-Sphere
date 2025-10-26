'use client';

import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Wallet, Download, ExternalLink } from 'lucide-react';

export const EnhancedWalletConnect: React.FC = () => {
  return (
    <div className="card p-8 max-w-2xl mx-auto">
      <div className="text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
            <Wallet className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3 drop-shadow-lg">Connect Your Wallet</h2>
          <p className="text-white/80 text-lg mb-6">
            Choose from a variety of secure Web3 wallets to get started
          </p>
        </div>
        
        {/* Main Connect Button */}
        <div className="mb-6">
          <ConnectButton 
            chainStatus="none"
            accountStatus="full"
            showBalance={true}
            modalSize="wide"
          />
        </div>
        
        {/* Available Wallets Info */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-left">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-violet-400 rounded-full"></div>
              Popular Wallets
            </h3>
            <ul className="text-sm text-white/80 space-y-2">
              <li className="flex items-center gap-2">• MetaMask</li>
              <li className="flex items-center gap-2">• Coinbase Wallet</li>
              <li className="flex items-center gap-2">• Browser Extensions</li>
              <li className="flex items-center gap-2">• Mobile Wallets</li>
            </ul>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-left">
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
              Connection Methods
            </h3>
            <ul className="text-sm text-white/80 space-y-2">
              <li className="flex items-center gap-2">• WalletConnect</li>
              <li className="flex items-center gap-2">• Injected Wallets</li>
              <li className="flex items-center gap-2">• Direct Connection</li>
              <li className="flex items-center gap-2">• QR Code (Mobile)</li>
            </ul>
          </div>
        </div>
        
        {/* Instructions */}
        <div className="bg-gradient-to-r from-violet-500/20 to-pink-500/20 border border-white/30 rounded-xl p-6 mb-4">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Don't have a wallet?
          </h3>
          <p className="text-white/80 mb-4">
            Download MetaMask or Coinbase Wallet to get started with Web3
          </p>
          <div className="flex gap-3 justify-center">
            <a 
              href="https://metamask.io/download/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary text-sm flex items-center gap-2"
            >
              MetaMask
              <ExternalLink className="w-4 h-4" />
            </a>
            <a 
              href="https://www.coinbase.com/wallet" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary text-sm flex items-center gap-2"
            >
              Coinbase
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        <p className="text-sm text-white/60">
          Supported networks: Celo Alfajores (Testnet), Celo (Mainnet)
        </p>
      </div>
    </div>
  );
};
