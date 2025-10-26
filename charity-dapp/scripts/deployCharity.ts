import { createPublicClient, createWalletClient, http, parseEther } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { celoAlfajores } from 'viem/chains';
import hre from 'hardhat';
import * as dotenv from 'dotenv';

dotenv.config();

async function main() {
  console.log('🚀 Deploying CharityPlatform Contract');
  console.log('=====================================');
  
  // Get environment variables
  const privateKey = process.env.PRIVATE_KEY;
  const rpcUrl = process.env.CELO_SEPOLIA_RPC_URL || 'https://alfajores-forno.celo-testnet.org';
  
  if (!privateKey) {
    console.error('❌ PRIVATE_KEY not found in environment variables');
    console.error('Please add PRIVATE_KEY to your .env file');
    process.exit(1);
  }
  
  // Create account and clients
  const account = privateKeyToAccount(privateKey as `0x${string}`);
  console.log('Deploying contracts with the account:', account.address);
  
  // Create wallet client
  const walletClient = createWalletClient({
    account,
    chain: celoAlfajores,
    transport: http(rpcUrl)
  });
  
  // Create public client
  const publicClient = createPublicClient({
    chain: celoAlfajores,
    transport: http(rpcUrl)
  });
  
  // Check balance
  const balance = await publicClient.getBalance({ address: account.address });
  console.log('Account balance:', parseEther(balance.toString()), 'CELO');
  
  if (balance === 0n) {
    console.error('❌ Insufficient balance! Please fund your account with CELO tokens.');
    console.error('Get testnet CELO from: https://faucet.celo.org/');
    process.exit(1);
  }
  
  console.log('\n📋 Contract Information:');
  console.log('Contract Name: CharityPlatform');
  console.log('Admin Address (hardcoded): 0x74E36d4A7b33057e3928CE4bf4C8C53A93361C34');
  console.log('Network: Celo Alfajores Testnet');
  console.log('RPC URL:', rpcUrl);
  
  // Get contract artifact
  const contractArtifact = await hre.artifacts.readArtifact('CharityPlatform');
  
  // Deploy the contract
  console.log('\n🔨 Deploying contract...');
  
  const hash = await walletClient.deployContract({
    abi: contractArtifact.abi,
    bytecode: contractArtifact.bytecode,
    args: []
  });
  
  console.log('⏳ Waiting for deployment to be mined...');
  console.log('Transaction hash:', hash);
  
  // Wait for deployment
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  const contractAddress = receipt.contractAddress;
  
  if (!contractAddress) {
    console.error('❌ Contract deployment failed!');
    process.exit(1);
  }
  
  console.log('\n✅ CharityPlatform deployed successfully!');
  console.log('==========================================');
  console.log('Contract Address:', contractAddress);
  console.log('Transaction Hash:', hash);
  console.log('Gas Used:', receipt.gasUsed?.toString());
  
  // Verify contract deployment
  console.log('\n🔍 Verifying deployment...');
  const code = await publicClient.getBytecode({ address: contractAddress });
  if (!code || code === '0x') {
    console.error('❌ Contract deployment verification failed!');
    process.exit(1);
  }
  console.log('✅ Contract code verified on blockchain');
  
  // Test contract functions
  console.log('\n🧪 Testing contract functions...');
  try {
    const admin = await publicClient.readContract({
      address: contractAddress,
      abi: contractArtifact.abi,
      functionName: 'admin'
    });
    
    const charityCount = await publicClient.readContract({
      address: contractAddress,
      abi: contractArtifact.abi,
      functionName: 'charityCount'
    });
    
    console.log('✅ Contract is responsive!');
    console.log('Admin:', admin);
    console.log('Initial Charity Count:', charityCount.toString());
    
    // Test if deployer can register as organizer
    console.log('\n📝 Testing organizer registration...');
    const registerTx = await walletClient.writeContract({
      address: contractAddress,
      abi: contractArtifact.abi,
      functionName: 'registerAsOrganizer'
    });
    
    console.log('Transaction hash:', registerTx);
    
    const isOrganizer = await publicClient.readContract({
      address: contractAddress,
      abi: contractArtifact.abi,
      functionName: 'organizers',
      args: [account.address]
    });
    
    console.log('✅ Successfully registered as organizer:', isOrganizer);
    
  } catch (error) {
    console.error('❌ Contract function test failed:', error);
  }
  
  // Save deployment info
  const deploymentInfo = {
    contractName: 'CharityPlatform',
    contractAddress: contractAddress,
    deployer: account.address,
    network: 'celoAlfajores',
    chainId: celoAlfajores.id,
    transactionHash: hash,
    gasUsed: receipt.gasUsed?.toString(),
    deployedAt: new Date().toISOString(),
    admin: '0x74E36d4A7b33057e3928CE4bf4C8C53A93361C34'
  };
  
  // Write deployment info to file
  const fs = await import('fs');
  const path = await import('path');
  const deploymentPath = path.join(process.cwd(), 'deployments', 'celoAlfajores.json');
  
  // Create deployments directory if it doesn't exist
  const deploymentsDir = path.dirname(deploymentPath);
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }
  
  fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
  console.log('\n💾 Deployment info saved to:', deploymentPath);
  
  console.log('\n🎉 Deployment completed successfully!');
  console.log('\n📋 Next Steps:');
  console.log('1. Update your scripts with the new contract address:', contractAddress);
  console.log('2. Test contract interaction using: npm run ethers');
  console.log('3. Verify contract on Celo Alfajores explorer');
  
  return contractAddress;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });