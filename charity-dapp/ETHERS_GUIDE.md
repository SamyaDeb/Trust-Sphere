# Ethers.js Interaction Guide

## Contract Verification & Interaction

Your Charity Platform contract is deployed at: **`0x8501d809f93da14eefb29a0a3a45b44687f78ac4`**

## 🚀 Available Scripts

### 1. Verify Contract Address
```bash
npm run verify
```
**What it does:**
- ✅ Verifies the contract exists on Celo Sepolia
- ✅ Checks contract responsiveness
- ✅ Displays contract information (admin, charity count)
- ✅ Lists all existing charities
- ✅ Shows contract status and network details

### 2. Full Ethers.js Interaction
```bash
npm run ethers
```
**What it does:**
- 🔍 Checks if you're registered as an organizer
- 📝 Registers you as an organizer if needed
- 🏗️ Creates a new charity campaign
- 💰 Makes a test donation (if charities are approved)
- 📊 Shows all charity information
- 🎯 Demonstrates full contract interaction

### 3. Admin Operations
```bash
npm run admin
```
**What it does:**
- 👑 Verifies admin privileges
- 📋 Lists all charities with status
- ✅ Approves pending charities
- ❌ Rejects pending charities
- 📊 Shows final charity status

## 🔧 Environment Setup

Create a `.env` file with:
```env
CELO_SEPOLIA_RPC_URL=https://alfajores-forno.celo-testnet.org
PRIVATE_KEY=your_private_key_here
```

## 📋 Contract Functions Available

### For Organizers:
- `registerAsOrganizer()` - Register as a charity organizer
- `registerCharity(name, description)` - Register a new charity

### For Donors:
- `donateToCharity(charityId)` - Donate to an approved charity

### For Admin:
- `approveCharity(charityId)` - Approve a pending charity
- `rejectCharity(charityId)` - Reject a pending charity

### View Functions:
- `admin()` - Get admin address
- `charityCount()` - Get total number of charities
- `getCharity(charityId)` - Get charity details
- `organizers(address)` - Check if address is an organizer
- `getDonation(charityId, donor)` - Get donation amount

## 🌐 Network Information

- **Network**: Celo Sepolia Testnet
- **Chain ID**: 44787
- **Explorer**: https://sepolia.celoscan.io/
- **Faucet**: https://faucet.celo.org/

## 💡 Usage Examples

### Check Contract Status:
```bash
npm run verify
```

### Interact with Contract:
```bash
npm run ethers
```

### Admin Operations:
```bash
npm run admin
```

## 🔍 Contract Address Verification

The contract address `0x8501d809f93da14eefb29a0a3a45b44687f78ac4` is verified to:
- ✅ Exist on Celo Sepolia testnet
- ✅ Have the correct CharityPlatform contract deployed
- ✅ Be responsive to function calls
- ✅ Have admin address: `0x74E36d4A7b33057e3928CE4bf4C8C53A93361C34`

## 🎯 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   # Add to .env file
   CELO_SEPOLIA_RPC_URL=https://alfajores-forno.celo-testnet.org
   PRIVATE_KEY=your_private_key
   ```

3. **Verify contract:**
   ```bash
   npm run verify
   ```

4. **Interact with contract:**
   ```bash
   npm run ethers
   ```

## 🚨 Important Notes

- **Admin Required**: Only the admin can approve/reject charities
- **Testnet Only**: This is on Celo Sepolia testnet
- **CELO Required**: You need testnet CELO for transactions
- **Private Key**: Keep your private key secure and never commit it to version control

