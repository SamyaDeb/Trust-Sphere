import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Web3Provider } from '@/providers/Web3Provider';
import { ContractProvider } from '@/contexts/ContractContext';
import { AuthProvider } from '@/contexts/AuthContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Trust Sphere - Where Trust Meets Impact',
  description: 'A decentralized charity platform built on Celo blockchain for transparent giving',
  keywords: 'charity, blockchain, celo, donations, web3, trust, transparency',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Web3Provider>
          <ContractProvider>
            <AuthProvider>
              {children}
            </AuthProvider>
          </ContractProvider>
        </Web3Provider>
      </body>
    </html>
  );
}
