import { createPublicClient, createWalletClient, http, parseEther } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { celoAlfajores } from 'viem/chains';
import { readContract, writeContract } from '@nomicfoundation/hardhat-toolbox-viem/plugins';
import hre from 'hardhat';

async function main() {
  console.log('Deploying CharityPlatform contract...');

  // Get the contract factory
  const CharityPlatform = await hre.viem.getContractAt('CharityPlatform', '0x8501d809f93da14eefb29a0a3a45b44687f78ac4');
  
  console.log('Contract already deployed at:', '0x8501d809f93da14eefb29a0a3a45b44687f78ac4');
  console.log('Admin address:', await CharityPlatform.read.admin());
  console.log('Charity count:', await CharityPlatform.read.charityCount());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

