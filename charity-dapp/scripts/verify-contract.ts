import { ethers } from 'ethers';
import * as dotenv from 'dotenv';

dotenv.config();

const CONTRACT_ADDRESS = '0x5808c60b53e6dba66bfaec8cfec28083d5ab90f7';
const CELO_SEPOLIA_RPC = process.env.CELO_SEPOLIA_RPC_URL || 'https://sepolia-forno.celo-testnet.org';

// Contract ABI - minimal interface for verification
const CONTRACT_ABI = [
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

async function verifyContract() {
  console.log('🔍 Verifying Contract Address');
  console.log('============================');
  console.log(`Contract Address: ${CONTRACT_ADDRESS}`);
  console.log(`Network: Celo Sepolia Testnet`);
  console.log(`RPC URL: ${CELO_SEPOLIA_RPC}`);
  
  try {
    // Create provider
    const provider = new ethers.JsonRpcProvider(CELO_SEPOLIA_RPC);
    
    // Create contract instance
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
    
    // Verify contract exists by calling a view function
    console.log('\n📋 Contract Information:');
    console.log('----------------------');
    
    const admin = await contract.admin();
    console.log(`Admin Address: ${admin}`);
    
    const charityCount = await contract.charityCount();
    console.log(`Total Charities: ${charityCount}`);
    
    // Check if contract is responsive
    console.log('\n✅ Contract Verification:');
    console.log('------------------------');
    console.log('✅ Contract exists and is responsive');
    console.log('✅ Contract is deployed on Celo Sepolia');
    console.log('✅ Contract functions are callable');
    
    // List existing charities if any
    if (Number(charityCount) > 0) {
      console.log('\n📊 Existing Charities:');
      console.log('---------------------');
      
      for (let i = 1; i <= Number(charityCount); i++) {
        try {
          const charity = await contract.getCharity(i);
          const statusText = charity[5] === 0 ? 'Pending' : charity[5] === 1 ? 'Approved' : 'Rejected';
          
          console.log(`\nCharity #${i}:`);
          console.log(`  Name: ${charity[1]}`);
          console.log(`  Description: ${charity[2]}`);
          console.log(`  Organizer: ${charity[3]}`);
          console.log(`  Total Raised: ${ethers.formatEther(charity[4])} CELO`);
          console.log(`  Status: ${statusText}`);
        } catch (error) {
          console.log(`Error reading charity ${i}:`, error.message);
        }
      }
    } else {
      console.log('\n📊 No charities registered yet');
    }
    
    console.log('\n🎉 Contract verification successful!');
    
  } catch (error) {
    console.error('\n❌ Contract verification failed:');
    console.error('Error:', error.message);
    
    if (error.message.includes('could not detect network')) {
      console.error('\n💡 Possible solutions:');
      console.error('1. Check your CELO_SEPOLIA_RPC_URL in .env file');
      console.error('2. Ensure you have a valid Celo Sepolia RPC endpoint');
      console.error('3. Try using: https://alfajores-forno.celo-testnet.org');
    }
    
    if (error.message.includes('call revert exception')) {
      console.error('\n💡 The contract address might not exist or be invalid');
    }
  }
}

verifyContract()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
