import { ethers } from 'ethers';
import * as dotenv from 'dotenv';

dotenv.config();

const CONTRACT_ADDRESS = '0x5808c60b53e6dba66bfaec8cfec28083d5ab90f7';
const CELO_SEPOLIA_RPC = process.env.CELO_SEPOLIA_RPC_URL || 'https://sepolia-forno.celo-testnet.org';
const PRIVATE_KEY = process.env.PRIVATE_KEY;

const CONTRACT_ABI = [
  'function admin() view returns (address)',
  'function charityCount() view returns (uint256)',
  'function getCharity(uint256) view returns (uint256, string, string, address, uint256, uint8)',
  'function approveCharity(uint256) external',
  'function rejectCharity(uint256) external'
];

async function adminOperations() {
  console.log('👑 Admin Operations - Charity Platform');
  console.log('=====================================');
  
  if (!PRIVATE_KEY) {
    console.error('❌ PRIVATE_KEY not found in environment variables');
    process.exit(1);
  }
  
  try {
    const provider = new ethers.JsonRpcProvider(CELO_SEPOLIA_RPC);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, wallet);
    
    console.log(`Contract Address: ${CONTRACT_ADDRESS}`);
    console.log(`Your Address: ${wallet.address}`);
    
    // Check if user is admin
    const admin = await contract.admin();
    console.log(`Admin Address: ${admin}`);
    
    if (wallet.address.toLowerCase() !== admin.toLowerCase()) {
      console.error('❌ You are not the admin of this contract');
      console.error(`Admin address: ${admin}`);
      console.error(`Your address: ${wallet.address}`);
      process.exit(1);
    }
    
    console.log('✅ You are the admin!');
    
    // Get all charities
    const charityCount = await contract.charityCount();
    console.log(`\n📊 Total Charities: ${charityCount}`);
    
    if (Number(charityCount) === 0) {
      console.log('No charities to review.');
      return;
    }
    
    // List all charities with their status
    console.log('\n📋 Charity Review:');
    console.log('------------------');
    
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
        
        // If charity is pending, show approval options
        if (charity[5] === 0) {
          console.log(`  ⏳ This charity is pending approval`);
        }
      } catch (error) {
        console.log(`Error reading charity ${i}:`, error.message);
      }
    }
    
    // Example: Approve second charity if it's pending
    console.log('\n🔍 Checking for pending charities...');
    const secondCharity = await contract.getCharity(2);
    
    if (secondCharity[5] === 0) { // Pending
      console.log('\n✅ Approving Charity #2...');
      try {
        const tx = await contract.approveCharity(2);
        console.log(`Transaction Hash: ${tx.hash}`);
        await tx.wait();
        console.log('✅ Charity #2 approved successfully!');
      } catch (error) {
        console.error('❌ Failed to approve charity:', error.message);
      }
    } else {
      console.log('Charity #2 is not pending approval.');
    }
    
    // Show final status
    console.log('\n📊 Final Status:');
    const finalCharity = await contract.getCharity(2);
    const finalStatus = finalCharity[5] === 0 ? 'Pending' : finalCharity[5] === 1 ? 'Approved' : 'Rejected';
    console.log(`Charity #2 Status: ${finalStatus}`);
    
    console.log('\n🎉 Admin operations completed!');
    
  } catch (error) {
    console.error('\n❌ Error during admin operations:');
    console.error(error.message);
  }
}

adminOperations()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
