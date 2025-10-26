import { createConfig } from 'wagmi';
import { celo, celoAlfajores } from 'wagmi/chains';
import { http, fallback } from 'viem';
import { 
  injected, 
  metaMask, 
  coinbaseWallet
} from 'wagmi/connectors';

// Create fallback transports for better reliability
const celoTransport = fallback([
  http('https://forno.celo.org', {
    retryCount: 3,
    retryDelay: 1000,
  }),
  http('https://celo-mainnet.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161', {
    retryCount: 2,
    retryDelay: 2000,
  }),
  http('https://rpc.ankr.com/celo', {
    retryCount: 2,
    retryDelay: 2000,
  }),
]);

const alfajoresTransport = fallback([
  http('https://alfajores-forno.celo-testnet.org', {
    retryCount: 3,
    retryDelay: 1000,
  }),
  http('https://celo-alfajores.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161', {
    retryCount: 2,
    retryDelay: 2000,
  }),
  http('https://rpc.ankr.com/celo_alfajores', {
    retryCount: 2,
    retryDelay: 2000,
  }),
]);

// Create wagmi config with connectors that don't trigger WalletConnect remote config
export const config = createConfig({
  chains: [celoAlfajores, celo],
  connectors: [
    metaMask(),
    coinbaseWallet({
      appName: 'Charity Platform',
      appLogoUrl: 'https://charity-platform.com/logo.png',
    }),
    injected(), // Keep injected last as fallback
  ],
  transports: {
    [celo.id]: celoTransport,
    [celoAlfajores.id]: alfajoresTransport,
  },
  ssr: false,
});

// Celo network configuration
export const celoConfig = {
  celo: {
    id: celo.id,
    name: 'Celo',
    network: 'celo',
    nativeCurrency: {
      decimals: 18,
      name: 'Celo',
      symbol: 'CELO',
    },
    rpcUrls: {
      default: { http: ['https://forno.celo.org'] },
      public: { http: ['https://forno.celo.org'] },
    },
    blockExplorers: {
      default: { name: 'CeloScan', url: 'https://celoscan.io' },
    },
  },
  celoAlfajores: {
    id: celoAlfajores.id,
    name: 'Celo Alfajores',
    network: 'celo-alfajores',
    nativeCurrency: {
      decimals: 18,
      name: 'Celo',
      symbol: 'CELO',
    },
    rpcUrls: {
      default: { http: ['https://alfajores-forno.celo-testnet.org'] },
      public: { http: ['https://alfajores-forno.celo-testnet.org'] },
    },
    blockExplorers: {
      default: { name: 'CeloScan', url: 'https://alfajores.celoscan.io' },
    },
  },
};