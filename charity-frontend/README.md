# Charity Platform Frontend

A modern, responsive frontend for the Charity Platform built with Next.js, wagmi, RainbowKit, and ethers.js.

## 🎨 Features

- **Modern UI**: Beautiful violet/cyan/blue gradient design
- **Web3 Integration**: Full wallet connection with RainbowKit
- **Celo Support**: Native Celo and Celo Alfajores network support
- **Contract Interaction**: Complete smart contract integration with ethers.js
- **Responsive Design**: Mobile-first responsive design
- **Real-time Updates**: Live charity data and status updates

## 🚀 Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **wagmi** - React hooks for Ethereum
- **RainbowKit** - Wallet connection UI
- **ethers.js** - Ethereum library
- **Lucide React** - Beautiful icons
- **Celo Network** - Blockchain network

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env.local
   ```
   
   Update `.env.local` with your values:
   ```env
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
   NEXT_PUBLIC_CONTRACT_ADDRESS=0x5808c60b53e6dba66bfaec8cfec28083d5ab90f7
   NEXT_PUBLIC_CHAIN_ID=44787
   ```

3. **Get WalletConnect Project ID:**
   - Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
   - Create a new project
   - Copy your Project ID to `.env.local`

## 🏃‍♂️ Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 🌐 Deployment

The app is ready for deployment on:
- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Any Node.js hosting**

## 🎯 Features Overview

### 🔗 Wallet Connection
- Connect with MetaMask, WalletConnect, and more
- Support for Celo and Celo Alfajores networks
- Automatic network switching

### 💝 Charity Management
- Create charity campaigns
- View all active charities
- Real-time donation tracking
- Admin approval system

### 💰 Donations
- Secure donations with ethers.js
- Real-time balance updates
- Transaction history
- Gas fee optimization

### 🎨 UI Components
- **Gradient Design**: Beautiful violet/cyan/blue gradients
- **Responsive Cards**: Modern charity cards
- **Interactive Buttons**: Smooth animations
- **Loading States**: User-friendly loading indicators
- **Error Handling**: Graceful error management

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Perfect tablet experience
- **Desktop**: Full desktop functionality
- **Touch Friendly**: Touch-optimized interactions

## 🔧 Configuration

### Contract Configuration
Update contract address in `src/lib/contract.ts`:
```typescript
export const CONTRACT_CONFIG = {
  address: '0x5808c60b53e6dba66bfaec8cfec28083d5ab90f7' as const,
  abi: CHARITY_PLATFORM_ABI,
};
```

### Network Configuration
Configure networks in `src/lib/wagmi.ts`:
```typescript
export const config = getDefaultConfig({
  appName: 'Charity Platform',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID,
  chains: [celo, celoAlfajores],
  transports: {
    [celo.id]: http('https://forno.celo.org'),
    [celoAlfajores.id]: http('https://alfajores-forno.celo-testnet.org'),
  },
});
```

## 🎨 Customization

### Colors
Update `tailwind.config.js` to customize colors:
```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ },
      secondary: { /* your colors */ },
      accent: { /* your colors */ }
    }
  }
}
```

### Gradients
Customize gradients in the config:
```javascript
backgroundImage: {
  'gradient-charity': 'linear-gradient(135deg, #a855f7 0%, #06b6d4 50%, #0ea5e9 100%)',
}
```

## 🚀 Production Checklist

- [ ] Set up WalletConnect Project ID
- [ ] Update contract address
- [ ] Configure environment variables
- [ ] Test wallet connections
- [ ] Verify contract interactions
- [ ] Test on mobile devices
- [ ] Optimize images and assets
- [ ] Set up analytics (optional)
- [ ] Configure domain and SSL

## 📞 Support

For issues and questions:
- Check the console for errors
- Verify wallet connection
- Ensure correct network
- Check contract address
- Verify environment variables

## 🎉 Ready to Deploy!

Your Charity Platform frontend is ready for production deployment with a beautiful, modern UI and full Web3 functionality!

