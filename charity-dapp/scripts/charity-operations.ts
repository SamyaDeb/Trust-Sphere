import hre from 'hardhat';
import * as dotenv from 'dotenv';

dotenv.config();

const CONTRACT_ADDRESS = '0x8501d809f93da14eefb29a0a3a45b44687f78ac4';

async function main() {
  console.log('Charity Platform Operations');
  console.log('==========================');
  
  const CharityPlatform = await hre.viem.getContractAt('CharityPlatform', CONTRACT_ADDRESS);
  const [deployer] = await hre.viem.getWalletClients();
  const deployerAddress = deployer.account.address;
  
  console.log('Contract Address:', CONTRACT_ADDRESS);
  console.log('Your Address:', deployerAddress);
  
  // Check if user is an organizer
  const isOrganizer = await CharityPlatform.read.organizers([deployerAddress]);
  console.log('Is Organizer:', isOrganizer);
  
  if (!isOrganizer) {
    console.log('\nRegistering as organizer...');
    try {
      await CharityPlatform.write.registerAsOrganizer();
      console.log('✅ Successfully registered as organizer!');
    } catch (error) {
      console.error('❌ Failed to register as organizer:', error);
      return;
    }
  }
  
  // Example: Register a new charity
  console.log('\nRegistering a new charity...');
  try {
    await CharityPlatform.write.registerCharity([
      'Help the Homeless',
      'A charity to help provide shelter and food for homeless people in our community'
    ]);
    console.log('✅ Charity registered successfully!');
  } catch (error) {
    console.error('❌ Failed to register charity:', error);
  }
  
  // Get charity count
  const charityCount = await CharityPlatform.read.charityCount();
  console.log(`\nTotal charities: ${charityCount}`);
  
  // List all charities
  console.log('\n=== All Charities ===');
  for (let i = 1; i <= Number(charityCount); i++) {
    try {
      const charity = await CharityPlatform.read.getCharity([BigInt(i)]);
      const statusText = charity.status === 0 ? 'Pending' : charity.status === 1 ? 'Approved' : 'Rejected';
      
      console.log(`\nCharity #${i}:`);
      console.log(`  Name: ${charity.name}`);
      console.log(`  Description: ${charity.description}`);
      console.log(`  Organizer: ${charity.organizer}`);
      console.log(`  Total Raised: ${charity.totalRaised} wei (${Number(charity.totalRaised) / 1e18} CELO)`);
      console.log(`  Status: ${statusText}`);
    } catch (error) {
      console.log(`Error reading charity ${i}:`, error);
    }
  }
  
  // Example donation (only if there are approved charities)
  if (Number(charityCount) > 0) {
    console.log('\n=== Making a Donation ===');
    try {
      // Check if first charity is approved
      const firstCharity = await CharityPlatform.read.getCharity([BigInt(1)]);
      if (firstCharity.status === 1) { // Approved
        console.log('Making a donation to charity #1...');
        await CharityPlatform.write.donateToCharity([BigInt(1)], {
          value: hre.viem.parseEther('0.001') // 0.001 CELO
        });
        console.log('✅ Donation successful!');
      } else {
        console.log('Charity #1 is not approved yet, cannot donate.');
      }
    } catch (error) {
      console.error('❌ Donation failed:', error);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

