# 🔧 Troubleshooting "Failed to fetch" Error

## Common Causes & Solutions

### 1. **Network Connection Issues** 🌐
**Problem**: Poor internet connection or network timeouts
**Solutions**:
- Check your internet connection
- Try refreshing the page
- Switch to a more stable network

### 2. **Wrong Network** ⛓️
**Problem**: Wallet connected to wrong blockchain network
**Solutions**:
- Switch to **Celo Alfajores Testnet** (Chain ID: 44787)
- In MetaMask: Click network dropdown → Select "Celo Alfajores"
- If not available, add network manually:
  - Network Name: `Celo Alfajores`
  - RPC URL: `https://alfajores-forno.celo-testnet.org`
  - Chain ID: `44787`
  - Currency Symbol: `CELO`
  - Block Explorer: `https://alfajores.celoscan.io`

### 3. **RPC Endpoint Issues** 🔌
**Problem**: Celo RPC endpoints are down or slow
**Solutions**:
- The app now uses multiple fallback RPC endpoints
- If issues persist, try switching networks in your wallet
- Wait a few minutes and try again

### 4. **Wallet Connection Issues** 👛
**Problem**: Wallet not properly connected or configured
**Solutions**:
- Disconnect and reconnect your wallet
- Make sure you're using a supported wallet (MetaMask, WalletConnect, etc.)
- Clear browser cache and try again

### 5. **Environment Variables** ⚙️
**Problem**: Missing or incorrect environment configuration
**Solutions**:
- Create a `.env.local` file in the project root
- Add the following variables:
```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-project-id-here
NEXT_PUBLIC_CELO_RPC_URL=https://forno.celo.org
NEXT_PUBLIC_CELO_ALFAJORES_RPC_URL=https://alfajores-forno.celo-testnet.org
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5808c60b53e6dba66bfaec8cfec28083d5ab90f7
NEXT_PUBLIC_CHAIN_ID=44787
```

## 🚀 Quick Fixes

### **Immediate Actions**:
1. **Refresh the page** (Ctrl+F5 or Cmd+Shift+R)
2. **Check your wallet network** - should be Celo Alfajores
3. **Disconnect and reconnect** your wallet
4. **Clear browser cache** and cookies

### **If Still Not Working**:
1. **Check browser console** for specific error messages
2. **Try a different browser** (Chrome, Firefox, Safari)
3. **Disable browser extensions** temporarily
4. **Try incognito/private mode**

## 🔍 Debug Information

The app now includes:
- ✅ **Network Status Indicator** - Shows connection issues
- ✅ **Multiple RPC Fallbacks** - More reliable connections
- ✅ **Better Error Messages** - Clearer troubleshooting guidance
- ✅ **Retry Mechanisms** - Automatic retry on failures

## 📞 Getting Help

If the issue persists:
1. Check the browser console for detailed error messages
2. Take a screenshot of any error messages
3. Note which wallet you're using
4. Check if other Web3 apps work on your network

## 🎯 Expected Behavior

**When Working Correctly**:
- Wallet connects without errors
- Network status shows "Connected"
- Dashboard loads with your role (Admin/Organizer/Donor)
- No console errors related to "Failed to fetch"

**Common Error Messages**:
- `Failed to fetch` → Network/RPC issues
- `User rejected` → Transaction cancelled by user
- `Network connection failed` → Internet connectivity issues
- `Wrong network` → Need to switch to Celo Alfajores

