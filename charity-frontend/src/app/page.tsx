'use client';

import React from 'react';
import { useAccount } from 'wagmi';
import { useAuth } from '@/contexts/AuthContext';
import { AdminDashboard } from '@/components/dashboards/AdminDashboard';
import { OrganizerDashboard } from '@/components/dashboards/OrganizerDashboard';
import { DonorDashboard } from '@/components/dashboards/DonorDashboard';
import { Navbar } from '@/components/Navbar';
import { LandingPage } from '@/components/LandingPage';
import { AnimatedLayout, DashboardTransition } from '@/components/AnimatedLayout';

export default function Home() {
  const { isConnected } = useAccount();
  const { user, role, loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="min-h-screen text-white">
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Loading...</h2>
            <p className="text-white/80">Connecting to Web3</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isConnected || !user) {
    return (
      <div className="min-h-screen text-white">
        <Navbar />
        <LandingPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <div className="min-h-screen p-8">
        <DashboardTransition transitionKey={role}>
          {role === 'admin' ? (
            <AdminDashboard />
          ) : (
            // Show both Donor and Organizer dashboards for regular users
            <div className="space-y-8">
              <OrganizerDashboard />
              <DonorDashboard />
            </div>
          )}
        </DashboardTransition>
      </div>
    </div>
  );
}