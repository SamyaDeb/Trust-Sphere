import { ethers } from 'ethers';
import * as dotenv from 'dotenv';

dotenv.config();

// Test with a known working contract address (USDC on Ethereum mainnet)
const TEST_CONTRACT_ADDRESS = '0xA0b86a33E6441b8c4C8C0C4C0C4C0C4C0C4C0C4C';
const CONTRACT_ADDRESS = '0x8501d809f93da14eefb29a0a3a45b44687f78ac4';

// Simple ABI for testing
const SIMPLE_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)'
];

async function testEthersConnection() {
  console.log('🧪 Testing Ethers.js Connection');
  console.log('===============================');
  
  // Test with a public RPC endpoint
  const rpcUrls = [
    'https://cloudflare-eth.com',
    'https://rpc.ankr.com/eth',
    'https://ethereum.publicnode.com'
  ];
  
  for (const rpcUrl of rpcUrls) {
    console.log(`\n🌐 Testing RPC: ${rpcUrl}`);
    
    try {
      const provider = new ethers.JsonRpcProvider(rpcUrl);
      
      // Test basic connection
      const blockNumber = await provider.getBlockNumber();
      console.log(`✅ Connected! Latest block: ${blockNumber}`);
      
      // Test with a known contract (USDC)
      const usdcAddress = '0xA0b86a33E6441b8c4C8C0C4C0C4C0C4C0C4C0C4C';
      const usdcContract = new ethers.Contract(usdcAddress, SIMPLE_ABI, provider);
      
      try {
        const name = await usdcContract.name();
        console.log(`✅ USDC Contract found: ${name}`);
      } catch (error) {
        console.log(`❌ USDC Contract test failed: ${error.message}`);
      }
      
      // Test with your contract address
      console.log(`\n🔍 Testing your contract: ${CONTRACT_ADDRESS}`);
      try {
        const code = await provider.getCode(CONTRACT_ADDRESS);
        if (code === '0x') {
          console.log(`❌ No contract found at ${CONTRACT_ADDRESS}`);
        } else {
          console.log(`✅ Contract code found! Length: ${code.length}`);
          
          // Try to call a simple function
          const charityContract = new ethers.Contract(CONTRACT_ADDRESS, [
            'function admin() view returns (address)'
          ], provider);
          
          const admin = await charityContract.admin();
          console.log(`✅ Contract is responsive! Admin: ${admin}`);
        }
      } catch (error) {
        console.log(`❌ Contract test failed: ${error.message}`);
      }
      
      return; // Success, exit
      
    } catch (error) {
      console.log(`❌ Connection failed: ${error.message}`);
    }
  }
  
  console.log('\n❌ All RPC endpoints failed');
}

testEthersConnection()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

