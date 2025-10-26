# Trust Sphere - Charity dApp

A decentralized charity platform built on Celo blockchain that combines trust, transparency, and blockchain technology to revolutionize charitable giving.

![Trust Sphere](https://img.shields.io/badge/Trust-Sphere-purple)
![Blockchain](https://img.shields.io/badge/Blockchain-Celo-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🌟 Features

### For Donors
- **Transparent Donations**: Track every donation on the blockchain
- **Verified Charities**: Only donate to approved charities
- **Real-time Updates**: See donations and impact in real-time
- **Donation History**: View your complete giving history

### For Organizers
- **Campaign Creation**: Create charity campaigns easily
- **Approval System**: Get campaigns verified by admin
- **Donor Analytics**: View donors and contributions for your charities
- **Total Raised**: Track total funds raised per charity

### For Admins
- **Campaign Management**: Approve or reject charity campaigns
- **Verified Charity List**: View all approved charities
- **Donor Insights**: See all donations and donor information
- **Fund Tracking**: Monitor total funds raised per charity

## 🏗️ Architecture

### Smart Contract
- **Solidity Contract**: CharityPlatform.sol deployed on Celo Alfajores
- **Contract Address**: `0x5808C60b53E6dba66bfaEC8CfEc28083d5AB90f7`
- **Network**: Celo Alfajores Testnet (Chain ID: 44787)

### Frontend
- **Framework**: Next.js 15 with TypeScript
- **Web3 Integration**: Wagmi v2, RainbowKit
- **UI/UX**: Tailwind CSS with modern violet-pink theme
- **State Management**: React Context API
- **Animations**: Framer Motion

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MetaMask or compatible wallet
- Celo Alfajores testnet configured

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/SamyaDeb/Charity-dApps.git
cd Charity-dApps
```

2. **Install dependencies**
```bash
cd charity-dapp
npm install

cd charity-frontend
npm install
```

3. **Configure environment variables**
```bash
# charity-dapp/.env
PRIVATE_KEY=your_private_key
CELO_ALFAJORES_RPC_URL=https://alfajores-forno.celo-testnet.org

# charity-frontend/.env.local
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

4. **Run the development server**
```bash
# Backend (Hardhat)
cd charity-dapp
npx hardhat node

# Frontend (Next.js)
cd charity-frontend
npm run dev
```

5. **Open your browser**
Navigate to `http://localhost:3000`

## 📖 Usage Guide

### Connecting Wallet
1. Click "Connect Wallet" button in navbar
2. Select MetaMask or another compatible wallet
3. Switch to Celo Alfajores testnet
4. Connect your wallet

### Donating to Charities
1. Browse approved charities in Donor Dashboard
2. Enter donation amount
3. Click "Donate" button
4. Confirm transaction in wallet
5. View donation confirmation

### Creating Charity Campaigns
1. Switch to Organizer Dashboard
2. Fill in charity details (name, description, goal)
3. Submit for admin approval
4. Track approval status
5. View donations once approved

### Admin Panel
1. View pending charity requests
2. Review charity details
3. Approve or reject campaigns
4. View all approved charities and donor analytics

## 🛠️ Tech Stack

### Smart Contracts
- **Solidity**: 0.8.24
- **Hardhat**: v3
- **OpenZeppelin**: Security standards
- **Ethers.js**: Contract interactions

### Frontend
- **Next.js**: 15.5.6
- **React**: 18.3
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Wagmi**: Web3 React hooks
- **RainbowKit**: Wallet connection
- **Framer Motion**: Animations
- **Lucide React**: Icons

## 🌐 Network Configuration

### Celo Alfajores Testnet
- **Chain ID**: 44787
- **RPC URL**: https://alfajores-forno.celo-testnet.org
- **Explorer**: https://alfajores.celoscan.io
- **Native Currency**: CELO

## 📁 Project Structure

```
charity-dapp/
├── contracts/
│   └── CharityPlatform.sol      # Main smart contract
├── scripts/
│   └── send-op-tx.ts             # Operations script
├── test/
│   └── Counter.ts                # Test files
└── hardhat.config.ts            # Hardhat configuration

charity-frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home page
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── dashboards/           # Dashboard components
│   │   ├── Navbar.tsx            # Navigation
│   │   └── LandingPage.tsx       # Landing page
│   ├── contexts/
│   │   ├── ContractContext.tsx    # Contract state
│   │   └── AuthContext.tsx       # Auth state
│   ├── providers/
│   │   └── Web3Provider.tsx      # Web3 setup
│   └── lib/
│       ├── wagmi.ts              # Wagmi config
│       └── contract.ts            # Contract ABI
└── public/                       # Static assets
```

## 🎨 Design

### Color Scheme
- **Primary**: Violet (#7c3aed)
- **Secondary**: Pink (#ec4899)
- **Accent**: Purple (#a855f7)
- **Background**: Gradient (Violet → Purple → Pink)

### Features
- **Glass Morphism**: Semi-transparent cards with backdrop blur
- **Gradient Overlays**: Modern color transitions
- **Smooth Animations**: Hover effects and transitions
- **Responsive Design**: Mobile-first approach

## 🔒 Security

- OpenZeppelin contracts for security standards
- Input validation on all user inputs
- Role-based access control (Admin, Organizer, Donor)
- Smart contract audits recommended

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please open an issue on GitHub.

## 🙏 Acknowledgments

- Built with ❤️ using Celo blockchain
- Inspired by transparent charitable giving
- Powered by Web3 technology

---

**Trust Sphere**: Where Trust Meets Impact • Transparent Charity • Blockchain-Powered Giving
