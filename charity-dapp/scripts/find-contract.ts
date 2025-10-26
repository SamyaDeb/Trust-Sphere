import { ethers } from 'ethers';
import * as dotenv from 'dotenv';

dotenv.config();

const CONTRACT_ADDRESS = '0x8501d809f93da14eefb29a0a3a45b44687f78ac4';

// Test different networks
const NETWORKS = [
  {
    name: 'Celo Sepolia',
    rpc: 'https://sepolia-forno.celo-testnet.org',
    chainId: 44787
  },
  {
    name: 'Celo Alfajores',
    rpc: 'https://alfajores-forno.celo-testnet.org',
    chainId: 44787
  },
  {
    name: 'Ethereum Sepolia',
    rpc: 'https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161',
    chainId: 11155111
  },
  {
    name: 'Ethereum Mainnet',
    rpc: 'https://mainnet.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161',
    chainId: 1
  }
];

const CONTRACT_ABI = [
  'function admin() view returns (address)',
  'function charityCount() view returns (uint256)'
];

async function findContract() {
  console.log('🔍 Searching for Contract Across Networks');
  console.log('==========================================');
  console.log(`Contract Address: ${CONTRACT_ADDRESS}`);
  
  for (const network of NETWORKS) {
    console.log(`\n🌐 Testing ${network.name}...`);
    console.log(`RPC: ${network.rpc}`);
    
    try {
      const provider = new ethers.JsonRpcProvider(network.rpc);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      
      // Test if contract exists by calling admin function
      const admin = await contract.admin();
      const charityCount = await contract.charityCount();
      
      console.log(`✅ Contract found on ${network.name}!`);
      console.log(`   Admin: ${admin}`);
      console.log(`   Charity Count: ${charityCount}`);
      console.log(`   Chain ID: ${network.chainId}`);
      
      return {
        network: network.name,
        rpc: network.rpc,
        chainId: network.chainId,
        admin,
        charityCount
      };
      
    } catch (error) {
      console.log(`❌ Contract not found on ${network.name}`);
      if (error.message.includes('could not decode result data')) {
        console.log(`   Reason: Contract doesn't exist at this address`);
      } else if (error.message.includes('network')) {
        console.log(`   Reason: Network connection issue`);
      } else {
        console.log(`   Reason: ${error.message}`);
      }
    }
  }
  
  console.log('\n❌ Contract not found on any tested network');
  console.log('\n💡 Possible reasons:');
  console.log('1. Contract address is incorrect');
  console.log('2. Contract is deployed on a different network');
  console.log('3. Contract was not deployed successfully');
  
  return null;
}

findContract()
  .then((result) => {
    if (result) {
      console.log('\n🎉 Contract found!');
      console.log(`Network: ${result.network}`);
      console.log(`RPC URL: ${result.rpc}`);
      console.log(`Chain ID: ${result.chainId}`);
    }
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

