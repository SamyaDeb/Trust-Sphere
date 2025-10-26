import { ethers } from 'ethers';
import * as dotenv from 'dotenv';

dotenv.config();

const CONTRACT_ADDRESS = '0x5808c60b53e6dba66bfaec8cfec28083d5ab90f7';
const CELO_SEPOLIA_RPC = process.env.CELO_SEPOLIA_RPC_URL || 'https://sepolia-forno.celo-testnet.org';
const PRIVATE_KEY = process.env.PRIVATE_KEY;

// Full Contract ABI
const CONTRACT_ABI = [
  'function admin() view returns (address)',
  'function charityCount() view returns (uint256)',
  'function organizers(address) view returns (bool)',
  'function getCharity(uint256) view returns (uint256, string, string, address, uint256, uint8)',
  'function getDonation(uint256, address) view returns (uint256)',
  'function registerAsOrganizer() external',
  'function registerCharity(string, string) external',
  'function donateToCharity(uint256) payable',
  'function approveCharity(uint256) external',
  'function rejectCharity(uint256) external',
  'event CharityRegistered(uint256 indexed charityId, address indexed organizer, string name)',
  'event CharityApproved(uint256 indexed charityId)',
  'event CharityRejected(uint256 indexed charityId)',
  'event DonationMade(uint256 indexed charityId, address indexed donor, uint256 amount)'
];

async function main() {
  console.log('🎯 Charity Platform - Ethers.js Interaction');
  console.log('===========================================');
  
  if (!PRIVATE_KEY) {
    console.error('❌ PRIVATE_KEY not found in environment variables');
    console.error('Please add PRIVATE_KEY to your .env file');
    process.exit(1);
  }
  
  try {
    // Create provider and wallet
    const provider = new ethers.JsonRpcProvider(CELO_SEPOLIA_RPC);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, wallet);
    
    console.log(`Contract Address: ${CONTRACT_ADDRESS}`);
    console.log(`Your Address: ${wallet.address}`);
    console.log(`Network: Celo Sepolia Testnet`);
    
    // Check if user is an organizer
    console.log('\n🔍 Checking Organizer Status...');
    const isOrganizer = await contract.organizers(wallet.address);
    console.log(`Is Organizer: ${isOrganizer}`);
    
    if (!isOrganizer) {
      console.log('\n📝 Registering as Organizer...');
      const tx = await contract.registerAsOrganizer();
      console.log(`Transaction Hash: ${tx.hash}`);
      await tx.wait();
      console.log('✅ Successfully registered as organizer!');
    }
    
    // Get contract info
    console.log('\n📊 Contract Information:');
    const admin = await contract.admin();
    const charityCount = await contract.charityCount();
    console.log(`Admin: ${admin}`);
    console.log(`Total Charities: ${charityCount}`);
    
    // List all charities
    if (Number(charityCount) > 0) {
      console.log('\n📋 Existing Charities:');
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
    }
    
    // Example: Register a new charity
    console.log('\n🏗️ Registering New Charity...');
    try {
      const tx = await contract.registerCharity(
        'Help the Children',
        'A charity focused on providing education and healthcare for underprivileged children'
      );
      console.log(`Transaction Hash: ${tx.hash}`);
      await tx.wait();
      console.log('✅ Charity registered successfully!');
    } catch (error) {
      console.error('❌ Failed to register charity:', error.message);
    }
    
    // Get updated charity count
    const newCharityCount = await contract.charityCount();
    console.log(`\nUpdated Charity Count: ${newCharityCount}`);
    
    // Example: Make a donation (if there are approved charities)
    if (Number(newCharityCount) > 0) {
      console.log('\n💰 Making a Test Donation...');
      try {
        // Check if first charity is approved
        const firstCharity = await contract.getCharity(1);
        if (firstCharity[5] === 1) { // Approved
          const donationAmount = ethers.parseEther('0.001'); // 0.001 CELO
          const tx = await contract.donateToCharity(1, { value: donationAmount });
          console.log(`Transaction Hash: ${tx.hash}`);
          await tx.wait();
          console.log('✅ Donation successful!');
          
          // Check donation amount
          const donationAmount_ = await contract.getDonation(1, wallet.address);
          console.log(`Your donation: ${ethers.formatEther(donationAmount_)} CELO`);
        } else {
          console.log('Charity #1 is not approved yet, cannot donate.');
        }
      } catch (error) {
        console.error('❌ Donation failed:', error.message);
      }
    }
    
    console.log('\n🎉 Interaction completed successfully!');
    
  } catch (error) {
    console.error('\n❌ Error during interaction:');
    console.error(error.message);
    
    if (error.message.includes('insufficient funds')) {
      console.error('\n💡 You need CELO tokens to perform transactions');
      console.error('Get testnet CELO from: https://faucet.celo.org/');
    }
    
    if (error.message.includes('network')) {
      console.error('\n💡 Check your RPC URL in .env file');
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
