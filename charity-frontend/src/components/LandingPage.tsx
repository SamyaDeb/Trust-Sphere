'use client';

import React from 'react';
import { EnhancedWalletConnect } from './EnhancedWalletConnect';
import { Heart, Shield, Users, ArrowRight } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen text-white">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-screen px-4 pt-16 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-violet-300 via-pink-300 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl">
            Trust Sphere
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-lg">
            Where Trust Meets Impact • Transparent Charity • Blockchain-Powered Giving
          </p>
          
          {/* Enhanced Wallet Connect */}
          <div className="mb-12">
            <EnhancedWalletConnect />
          </div>
          
          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Donate</h3>
              <p className="text-white/80 text-lg">
                Support approved charities with transparent, secure donations
              </p>
            </div>
            
            <div className="card text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Organize</h3>
              <p className="text-white/80 text-lg">
                Create charity campaigns and get them approved by admins
              </p>
            </div>
            
            <div className="card text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-violet-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Admin</h3>
              <p className="text-white/80 text-lg">
                Review and approve charity campaigns for the community
              </p>
            </div>
          </div>
          
          {/* How it works */}
          <div className="mt-16 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-white drop-shadow-lg">How It Works</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-6 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center text-lg font-bold shadow-lg">1</div>
                <p className="text-white/90 text-lg font-medium">Connect your MetaMask wallet to the platform</p>
              </div>
              <div className="flex items-center gap-6 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-lg font-bold shadow-lg">2</div>
                <p className="text-white/90 text-lg font-medium">Create charity campaigns or donate to existing ones</p>
              </div>
              <div className="flex items-center gap-6 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                <div className="w-12 h-12 bg-gradient-to-r from-violet-400 to-pink-500 rounded-full flex items-center justify-center text-lg font-bold shadow-lg">3</div>
                <p className="text-white/90 text-lg font-medium">Track donations and see real-time updates on the blockchain</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
