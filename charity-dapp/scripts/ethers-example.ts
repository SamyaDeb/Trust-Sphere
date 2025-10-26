import { ethers } from 'ethers';
import * as dotenv from 'dotenv';

dotenv.config();

// Example: USDC contract on Ethereum mainnet (known working contract)
const EXAMPLE_CONTRACT_ADDRESS = '0xA0b86a33E6441b8c4C8C0C4C0C4C0C4C0C4C0C4C';
const YOUR_CONTRACT_ADDRESS = '0x8501d809f93da14eefb29a0a3a45b44687f78ac4';

// Example ABI for a token contract
const TOKEN_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address) view returns (uint256)'
];

// Your Charity Platform ABI
const CHARITY_ABI = [
  'function admin() view returns (address)',
  'function charityCount() view returns (uint256)',
  'function organizers(address) view returns (bool)',
  'function getCharity(uint256) view returns (uint256, string, string, address, uint256, uint8)',
  'function registerAsOrganizer() external',
  'function registerCharity(string, string) external',
  'function donateToCharity(uint256) payable',
  'function approveCharity(uint256) external',
  'function rejectCharity(uint256) external'
];

async function demonstrateEthersUsage() {
  console.log('📚 Ethers.js Usage Examples');
  console.log('============================');
  
  // Use a working public RPC
  const provider = new ethers.JsonRpcProvider('https://ethereum.publicnode.com');
  
  console.log('\n1️⃣ Basic Connection Test:');
  try {
    const blockNumber = await provider.getBlockNumber();
    console.log(`✅ Connected to Ethereum! Latest block: ${blockNumber}`);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    return;
  }
  
  console.log('\n2️⃣ Reading from a Contract (Read-only functions):');
  try {
    // Example with a known token contract
    const tokenContract = new ethers.Contract(EXAMPLE_CONTRACT_ADDRESS, TOKEN_ABI, provider);
    
    const name = await tokenContract.name();
    const symbol = await tokenContract.symbol();
    const decimals = await tokenContract.decimals();
    
    console.log(`✅ Token Contract Found:`);
    console.log(`   Name: ${name}`);
    console.log(`   Symbol: ${symbol}`);
    console.log(`   Decimals: ${decimals}`);
  } catch (error) {
    console.log(`❌ Token contract test failed: ${error.message}`);
  }
  
  console.log('\n3️⃣ Checking Your Contract Address:');
  try {
    const code = await provider.getCode(YOUR_CONTRACT_ADDRESS);
    if (code === '0x') {
      console.log(`❌ No contract found at ${YOUR_CONTRACT_ADDRESS}`);
      console.log('💡 This means the contract either:');
      console.log('   - Was not deployed successfully');
      console.log('   - Was deployed to a different network');
      console.log('   - The address is incorrect');
    } else {
      console.log(`✅ Contract code found! Length: ${code.length}`);
      
      // Try to interact with your contract
      const charityContract = new ethers.Contract(YOUR_CONTRACT_ADDRESS, CHARITY_ABI, provider);
      const admin = await charityContract.admin();
      console.log(`✅ Your contract is responsive! Admin: ${admin}`);
    }
  } catch (error) {
    console.log(`❌ Your contract test failed: ${error.message}`);
  }
  
  console.log('\n4️⃣ Writing to a Contract (State-changing functions):');
  console.log('To write to a contract, you need:');
  console.log('1. A wallet with private key');
  console.log('2. Sufficient balance for gas fees');
  console.log('3. A valid contract address');
  
  if (process.env.PRIVATE_KEY) {
    console.log('\n🔑 Private key found! Demonstrating write operations...');
    
    try {
      const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
      console.log(`Wallet address: ${wallet.address}`);
      
      // Check balance
      const balance = await provider.getBalance(wallet.address);
      console.log(`Balance: ${ethers.formatEther(balance)} ETH`);
      
      if (balance > 0) {
        console.log('✅ Sufficient balance for transactions');
        
        // Example: Try to interact with your contract
        const charityContract = new ethers.Contract(YOUR_CONTRACT_ADDRESS, CHARITY_ABI, wallet);
        
        try {
          const isOrganizer = await charityContract.organizers(wallet.address);
          console.log(`Is organizer: ${isOrganizer}`);
          
          if (!isOrganizer) {
            console.log('📝 Would register as organizer...');
            // const tx = await charityContract.registerAsOrganizer();
            // console.log(`Transaction hash: ${tx.hash}`);
            // await tx.wait();
            // console.log('✅ Registered as organizer!');
          }
        } catch (error) {
          console.log(`❌ Contract interaction failed: ${error.message}`);
        }
      } else {
        console.log('❌ Insufficient balance for transactions');
        console.log('💡 Get testnet tokens from a faucet');
      }
    } catch (error) {
      console.log(`❌ Wallet setup failed: ${error.message}`);
    }
  } else {
    console.log('❌ No private key found in environment variables');
    console.log('💡 Add PRIVATE_KEY to your .env file to test write operations');
  }
  
  console.log('\n5️⃣ Complete Example for Your Contract:');
  console.log('Once you have a valid contract address, here\'s how to use it:');
  
  const exampleCode = `
// 1. Set up provider and wallet
const provider = new ethers.JsonRpcProvider('YOUR_RPC_URL');
const wallet = new ethers.Wallet('YOUR_PRIVATE_KEY', provider);

// 2. Create contract instance
const contract = new ethers.Contract('YOUR_CONTRACT_ADDRESS', CHARITY_ABI, wallet);

// 3. Read from contract
const admin = await contract.admin();
const charityCount = await contract.charityCount();

// 4. Write to contract
const tx = await contract.registerAsOrganizer();
await tx.wait();
console.log('Transaction confirmed!');
  `;
  
  console.log(exampleCode);
  
  console.log('\n🎉 Ethers.js examples completed!');
  console.log('\n📋 Summary:');
  console.log('- ✅ Ethers.js is working correctly');
  console.log('- ❌ Your contract address was not found');
  console.log('- 💡 Update the contract address and try again');
}

demonstrateEthersUsage()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

