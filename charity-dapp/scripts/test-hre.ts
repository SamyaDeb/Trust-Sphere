import hre from 'hardhat';

async function main() {
  console.log('🔍 Testing Hardhat Runtime Environment');
  console.log('=====================================');
  
  console.log('Available properties in hre:');
  console.log(Object.keys(hre));
  
  console.log('\nNetwork:', hre.network.name);
  
  try {
    const chainId = await hre.viem.getChainId();
    console.log('Chain ID:', chainId);
  } catch (error) {
    console.log('Error getting chain ID:', error.message);
  }
  
  try {
    const clients = await hre.viem.getWalletClients();
    console.log('Wallet clients:', clients.length);
    console.log('First client address:', clients[0]?.account?.address);
  } catch (error) {
    console.log('Error getting wallet clients:', error.message);
  }
  
  try {
    const publicClient = await hre.viem.getPublicClient();
    console.log('Public client available');
  } catch (error) {
    console.log('Error getting public client:', error.message);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

