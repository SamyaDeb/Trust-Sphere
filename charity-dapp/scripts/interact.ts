import { createPublicClient, createWalletClient, http, parseEther } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { celoAlfajores } from 'viem/chains';
import hre from 'hardhat';
import * as dotenv from 'dotenv';

dotenv.config();

const CONTRACT_ADDRESS = '0x8501d809f93da14eefb29a0a3a45b44687f78ac4';

async function main() {
  console.log('Interacting with deployed CharityPlatform contract...');
  console.log('Contract address:', CONTRACT_ADDRESS);

  // Get the contract instance
  const CharityPlatform = await hre.viem.getContractAt('CharityPlatform', CONTRACT_ADDRESS);
  
  // Get contract info
  console.log('\n=== Contract Information ===');
  console.log('Admin address:', await CharityPlatform.read.admin());
  console.log('Total charities:', await CharityPlatform.read.charityCount());
  
  // Check if current account is an organizer
  const [deployer] = await hre.viem.getWalletClients();
  const deployerAddress = deployer.account.address;
  console.log('Deployer address:', deployerAddress);
  console.log('Is organizer:', await CharityPlatform.read.organizers([deployerAddress]));
  
  // If not an organizer, register as one
  if (!(await CharityPlatform.read.organizers([deployerAddress]))) {
    console.log('\n=== Registering as Organizer ===');
    try {
      await CharityPlatform.write.registerAsOrganizer();
      console.log('Successfully registered as organizer!');
    } catch (error) {
      console.error('Failed to register as organizer:', error);
    }
  }
  
  // Get all charities
  const charityCount = await CharityPlatform.read.charityCount();
  console.log('\n=== Existing Charities ===');
  
  for (let i = 1; i <= Number(charityCount); i++) {
    try {
      const charity = await CharityPlatform.read.getCharity([BigInt(i)]);
      console.log(`\nCharity ${i}:`);
      console.log(`  Name: ${charity.name}`);
      console.log(`  Description: ${charity.description}`);
      console.log(`  Organizer: ${charity.organizer}`);
      console.log(`  Total Raised: ${charity.totalRaised} wei`);
      console.log(`  Status: ${charity.status === 0 ? 'Pending' : charity.status === 1 ? 'Approved' : 'Rejected'}`);
    } catch (error) {
      console.log(`Error reading charity ${i}:`, error);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

